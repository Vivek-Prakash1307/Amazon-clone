package handlers

import (
	"net/http"
	
	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"

	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/auth"
	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/models"
)

type AuthHandler struct{ DB *gorm.DB }

func (h *AuthHandler) Register(c *gin.Context) {
	var body struct{ Name, Email, Password string }
	if err := c.BindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "bad input"}); return
	}
	if body.Email == "" || body.Password == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "missing email/password"}); return
	}
	hash, _ := bcrypt.GenerateFromPassword([]byte(body.Password), 12)
	user := models.User{Name: body.Name, Email: body.Email, Password: string(hash)}
	if err := h.DB.Create(&user).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "email already in use"}); return
	}
	token, _ := auth.GenerateToken(user.ID)
	c.JSON(http.StatusOK, gin.H{"token": token, "user": gin.H{"id": user.ID, "name": user.Name, "email": user.Email}})
}

func (h *AuthHandler) Login(c *gin.Context) {
	var body struct{ Email, Password string }
	if err := c.BindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "bad input"}); return
	}
	var u models.User
	if err := h.DB.Where("email = ?", body.Email).First(&u).Error; err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "invalid credentials"}); return
	}
	if bcrypt.CompareHashAndPassword([]byte(u.Password), []byte(body.Password)) != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "invalid credentials"}); return
	}
	token, _ := auth.GenerateToken(u.ID)
	c.JSON(http.StatusOK, gin.H{"token": token, "user": gin.H{"id": u.ID, "name": u.Name, "email": u.Email}})
}
