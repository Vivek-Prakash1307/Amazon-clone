package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/models"
)

type OrderHandler struct{ DB *gorm.DB }

// Checkout creates order from cart (mock payment)
func (h *OrderHandler) Checkout(c *gin.Context) {
	var cart []models.CartItem
	uid := userID(c)
	h.DB.Preload("Product").Where("user_id = ?", uid).Find(&cart)
	if len(cart) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "cart empty"}); return
	}
	var total int64
	var items []models.OrderItem
	for _, ci := range cart {
		total += int64(ci.Qty) * ci.Product.Price
		items = append(items, models.OrderItem{
			ProductID: ci.ProductID, Title: ci.Product.Title, Price: ci.Product.Price,
			Qty: ci.Qty, ImageURL: ci.Product.ImageURL,
		})
	}
	order := models.Order{UserID: uid, Total: total, Status: "placed", Items: items}
	if err := h.DB.Create(&order).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "could not place order"}); return
	}
	// clear cart
	h.DB.Where("user_id = ?", uid).Delete(&models.CartItem{})
	c.JSON(http.StatusOK, order)
}

func (h *OrderHandler) List(c *gin.Context) {
	var orders []models.Order
	h.DB.Preload("Items").Where("user_id = ?", userID(c)).Order("id DESC").Find(&orders)
	c.JSON(http.StatusOK, orders)
}
