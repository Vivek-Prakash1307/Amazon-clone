package handlers

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	
	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/models"
)

type CartHandler struct{ DB *gorm.DB }

func userID(c *gin.Context) uint {
	v, _ := c.Get("userId")
	return v.(uint)
}

func (h *CartHandler) Get(c *gin.Context) {
	var items []models.CartItem
	h.DB.Preload("Product").Where("user_id = ?", userID(c)).Find(&items)
	c.JSON(http.StatusOK, items)
}

func (h *CartHandler) Add(c *gin.Context) {
	var body struct{ ProductID uint; Qty int }
	if err := c.BindJSON(&body); err != nil || body.Qty <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "bad input"}); return
	}
	var item models.CartItem
	err := h.DB.Where("user_id = ? AND product_id = ?", userID(c), body.ProductID).First(&item).Error
	if err == nil {
		item.Qty += body.Qty
		h.DB.Save(&item)
	} else {
		item = models.CartItem{UserID: userID(c), ProductID: body.ProductID, Qty: body.Qty}
		h.DB.Create(&item)
	}
	h.DB.Preload("Product").First(&item, item.ID)
	c.JSON(http.StatusOK, item)
}

func (h *CartHandler) Update(c *gin.Context) {
	id, _ := strconv.Atoi(c.Param("id"))
	var body struct{ Qty int }
	if err := c.BindJSON(&body); err != nil || body.Qty < 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "bad input"}); return
	}
	var item models.CartItem
	if err := h.DB.Where("id = ? AND user_id = ?", id, userID(c)).First(&item).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "not found"}); return
	}
	if body.Qty == 0 {
		h.DB.Delete(&item)
		c.Status(http.StatusNoContent)
		return
	}
	item.Qty = body.Qty
	h.DB.Save(&item)
	h.DB.Preload("Product").First(&item)
	c.JSON(http.StatusOK, item)
}

func (h *CartHandler) Clear(c *gin.Context) {
	h.DB.Where("user_id = ?", userID(c)).Delete(&models.CartItem{})
	c.Status(http.StatusNoContent)
}
