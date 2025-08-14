package main

import (
	"log"
	"os"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/auth"
	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/database"
	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/handlers"
	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/models"
	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/seed"
)

func autoMigrate(db *gorm.DB) {
	db.AutoMigrate(&models.User{}, &models.Product{}, &models.CartItem{}, &models.Order{}, &models.OrderItem{})
	seed.Run(db)
}

func main() {
	_ = os.Setenv("TZ", "UTC")
	port := os.Getenv("PORT")
	if port == "" { port = "8080" }
	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		log.Fatal("DATABASE_URL not set")
	}
	database.Connect(dsn)
	autoMigrate(database.DB)

	r := gin.Default()
	r.GET("/health", func(c *gin.Context) { c.JSON(200, gin.H{"ok": true}) })

	ah := &handlers.AuthHandler{DB: database.DB}
	ph := &handlers.ProductHandler{DB: database.DB}
	ch := &handlers.CartHandler{DB: database.DB}
	oh := &handlers.OrderHandler{DB: database.DB}

	api := r.Group("/api")
	{
		api.POST("/auth/register", ah.Register)
		api.POST("/auth/login", ah.Login)

		api.GET("/products", ph.List)
		api.GET("/products/:id", ph.Get)

		authz := api.Group("")
		authz.Use(auth.RequireAuth())
		{
			authz.GET("/cart", ch.Get)
			authz.POST("/cart", ch.Add)
			authz.PUT("/cart/:id", ch.Update)
			authz.DELETE("/cart", ch.Clear)

			authz.POST("/checkout", oh.Checkout)
			authz.GET("/orders", oh.List)
		}
	}
	log.Printf("🚀 Backend on :%s", port)
	if err := r.Run(":" + port); err != nil { log.Fatal(err) }
}
