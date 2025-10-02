const sampleListings = [
  {
    title: "Seaside Sunrise Retreat",
    description: "Wake up to stunning ocean views and soft morning light in this stylish beachside bungalow.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    }, 
    price: 4500, // INR per night (~$55)
    location: "Goa",
    country: "India"
  },
  {
    title: "Hillside Haven",
    description: "Modern home nestled on a hill with panoramic forest views and tranquil ambiance.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    price: 5200, 
    location: "Munnar",
    country: "India"
  },
  {
    title: "Urban Loft Escape",
    description: "Industrial-chic loft right in the city center, ideal for art lovers and urban explorers.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1493809842364-78817add7ffb",
    },
    price: 7000, 
    location: "Mumbai",
    country: "India"
  },
  {
    title: "Cottage in the Pines",
    description: "Rustic wooden cottage nestled among pine trees—your perfect escape from the city buzz.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    },
    price: 3800,
    location: "Shimla",
    country: "India"
  },
  {
    title: "Riverside Villa",
    description: "Elegant villa with river views, open glass walls, and natural surroundings.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    },
    price: 8200,
    location: "Alleppey",
    country: "India"
  },
  {
    title: "Desert Dune Camp",
    description: "Chic tents right on sand dunes—enjoy starlit skies and magical desert tranquility.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    price: 2900,
    location: "Jaisalmer",
    country: "India"
  },
  {
    title: "Lakeside Treehouse",
    description: "Unique treehouse suspended over the lake, surrounded by quiet forest.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1582719478190-89a3a7e518b0",
    },
    price: 6000,
    location: "Kodaikanal",
    country: "India"
  },
  {
    title: "Vintage Palace Stay",
    description: "Live like royalty in a heritage palace with grand courtyards and antique decor.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1582719478144-b8607f1db79b",
    },
    price: 12500,
    location: "Jaipur",
    country: "India"
  },
  {
    title: "Snow Chalet Retreat",
    description: "Cozy chalet covered in snow—perfect for winter lovers and snow junkies.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1484154218962-a197022b5858",
    },
    price: 9500,
    location: "Gulmarg",
    country: "India"
  },
  {
    title: "Tropical Island Hut",
    description: "Charming hut steps away from turquoise waters and palm-lined beaches.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1523906834658-6e24ef2386f9",
    },
    price: 7200,
    location: "Andaman Islands",
    country: "India"
  },
  {
    title: "Countryside Farmhouse",
    description: "Peaceful farmhouse stay surrounded by lush greenery and open fields.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
    },
    price: 4000,
    location: "Tuscany",
    country: "Italy"
  },
  {
    title: "Luxury Villa with Pool",
    description: "Spacious villa with private pool, modern interiors, and chef services.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    price: 18000,
    location: "Los Angeles",
    country: "USA"
  },
  {
    title: "Lakeview Cabin",
    description: "Cozy wooden cabin with breathtaking lake and mountain views.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1472220625704-91e1462799b2",
    },
    price: 11000,
    location: "Lake Tahoe",
    country: "USA"
  },
  {
    title: "City Loft",
    description: "Trendy loft in the heart of downtown with skyline views.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
  
        },    price: 12500,
    location: "Berlin",
    country: "Germany"
  },
  {
    title: "Safari Lodge",
    description: "Experience wildlife up close in this luxury safari lodge.",
    image:{
      filename:"listingimage",
      url:"https://images.unsplash.com/photo-1534081333815-ae5019106622",
    },
    price: 16000,
    location: "Nairobi",
    country: "Kenya"
  }
];

module.exports = { data: sampleListings };
