package seed

import (
	"gorm.io/gorm"
	"github.com/Vivek-Prakash1307/amazon-clone/backend/internal/models"
)

func Run(db *gorm.DB) {
	var count int64
	db.Model(&models.Product{}).Count(&count)
	if count > 0 { return }

	products := []models.Product{
		{Title: "Noise Cancelling Headphones", Description: "Over-ear, 30h battery", Price: 7999, ImageURL: "https://images.unsplash.com/photo-1518443860701-05a1d8e3f34a?q=80&w=800", Category: "Electronics"},
		{Title: "Smart Watch", Description: "Heart-rate, GPS, AMOLED", Price: 5999, ImageURL: "https://images.unsplash.com/photo-1518441902112-fd5f44f6c8f3?q=80&w=800", Category: "Electronics"},
		{Title: "Backpack 30L", Description: "Water resistant, laptop slot", Price: 2499, ImageURL: "https://images.unsplash.com/photo-1514477917009-389c76a86b68?q=80&w=800", Category: "Bags"},
		{Title: "Sneakers", Description: "Breathable, lightweight", Price: 3499, ImageURL: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800", Category: "Fashion"},
	}
	db.Create(&products)
}
