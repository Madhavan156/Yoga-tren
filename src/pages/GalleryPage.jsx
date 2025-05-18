import { useState, useEffect } from 'react'
import './GalleryPage.css'

function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [images, setImages] = useState([])
  
  useEffect(() => {
    // Sample gallery images
    const galleryImages = [
      {
        id: 1,
        src: 'https://images.pexels.com/photos/3822306/pexels-photo-3822306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'classes',
        title: 'Morning Flow Session'
      },
      {
        id: 2,
        src: 'https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'poses',
        title: 'Advanced Balance Pose'
      },
      {
        id: 3,
        src: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'retreat',
        title: 'Beachside Retreat'
      },
      {
        id: 4,
        src: 'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'classes',
        title: 'Group Practice'
      },
      {
        id: 5,
        src: 'https://images.pexels.com/photos/3823185/pexels-photo-3823185.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'poses',
        title: 'Mindful Meditation'
      },
      {
        id: 6,
        src: 'https://images.pexels.com/photos/3984340/pexels-photo-3984340.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'poses',
        title: 'Warrior Pose'
      },
      {
        id: 7,
        src: 'https://images.pexels.com/photos/4662438/pexels-photo-4662438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'retreat',
        title: 'Mountain Yoga Retreat'
      },
      {
        id: 8,
        src: 'https://images.pexels.com/photos/3822191/pexels-photo-3822191.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'classes',
        title: 'Partner Yoga'
      },
      {
        id: 9,
        src: 'https://images.pexels.com/photos/4327141/pexels-photo-4327141.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        category: 'retreat',
        title: 'Sunrise Yoga Session'
      }
    ]
    
    setImages(galleryImages)
  }, [])
  
  const handleFilterChange = (filter) => {
    setActiveFilter(filter)
  }
  
  const filteredImages = activeFilter === 'all' 
    ? images 
    : images.filter(image => image.category === activeFilter)
  
  return (
    <div className="gallery-page">
      <div className="gallery-hero">
        <div className="container">
          <h1>Yoga Gallery</h1>
          <p>
            Explore our collection of images showcasing our yoga classes, 
            poses, and retreats around the world.
          </p>
        </div>
      </div>
      
      <div className="container">
        <div className="gallery-filters">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'classes' ? 'active' : ''}`}
            onClick={() => handleFilterChange('classes')}
          >
            Classes
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'poses' ? 'active' : ''}`}
            onClick={() => handleFilterChange('poses')}
          >
            Poses
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'retreat' ? 'active' : ''}`}
            onClick={() => handleFilterChange('retreat')}
          >
            Retreats
          </button>
        </div>
        
        <div className="gallery-grid">
          {filteredImages.map(image => (
            <div key={image.id} className="gallery-item">
              <div className="gallery-image">
                <img src={image.src} alt={image.title} />
                <div className="gallery-overlay">
                  <h3>{image.title}</h3>
                  <p className="gallery-category">
                    {image.category.charAt(0).toUpperCase() + image.category.slice(1)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GalleryPage