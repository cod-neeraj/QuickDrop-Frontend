// import React from 'react';
// import { Card, CardContent, CardFooter } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Star, Heart, ShoppingCart } from 'lucide-react';
// import { Link } from 'react-router-dom';

// interface ProductGridProps {
//   currentPage: number;
//   filters: any;
// }

// // Mock product data
// const mockProducts = Array.from({ length: 48 }, (_, i) => ({
//   id: i + 1,
//   name: `Product ${i + 1}`,
//   price: Math.floor(Math.random() * 500) + 50,
//   originalPrice: Math.floor(Math.random() * 200) + 600,
//   rating: (Math.random() * 2 + 3).toFixed(1),
//   reviews: Math.floor(Math.random() * 500) + 10,
//   image: `/api/placeholder/300/300?text=Product${i + 1}`,
//   category: ['Electronics', 'Clothing', 'Home & Garden', 'Sports'][Math.floor(Math.random() * 4)],
//   brand: ['Apple', 'Samsung', 'Nike', 'Adidas'][Math.floor(Math.random() * 4)],
//   inStock: Math.random() > 0.2,
//   isNew: Math.random() > 0.7,
//   discount: Math.floor(Math.random() * 30) + 10
// }));

// export const ProductGrid: React.FC<ProductGridProps> = ({ currentPage, filters }) => {
//   const productsPerPage = 12;
//   const startIndex = (currentPage - 1) * productsPerPage;
//   const endIndex = startIndex + productsPerPage;
  
//   // Filter products based on filters
//   const filteredProducts = mockProducts.filter(product => {
//     if (filters.category && product.category !== filters.category) return false;
//     if (filters.brand && product.brand !== filters.brand) return false;
//     if (filters.rating && parseFloat(product.rating) < filters.rating) return false;
//     if (filters.inStock && !product.inStock) return false;
//     if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false;
//     return true;
//   });

//   const currentProducts = filteredProducts.slice(startIndex, endIndex);

//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//       {currentProducts.map((product) => (
//         <Card key={product.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
//           <div className="relative">
//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
//             />
            
//             {/* Badges */}
//             <div className="absolute top-3 left-3 flex flex-col gap-1">
//               {product.isNew && (
//                 <Badge className="bg-primary text-primary-foreground">New</Badge>
//               )}
//               {product.discount > 0 && (
//                 <Badge className="bg-accent text-accent-foreground">-{product.discount}%</Badge>
//               )}
//               {!product.inStock && (
//                 <Badge variant="destructive">Out of Stock</Badge>
//               )}
//             </div>

//             {/* Wishlist Button */}
//             <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
//               <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
//             </button>

//             {/* Quick View Overlay */}
//             <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//               <Link to="/">
//                 <Button variant="secondary" size="sm">
//                   Quick View
//                 </Button>
//               </Link>
//             </div>
//           </div>

//           <CardContent className="p-4">
//             <div className="space-y-2">
//               <h3 className="font-medium text-foreground line-clamp-2 hover:text-primary cursor-pointer">
//                 <Link to="/">{product.name}</Link>
//               </h3>
              
//               <p className="text-sm text-muted-foreground">{product.brand}</p>

//               {/* Rating */}
//               <div className="flex items-center gap-1">
//                 <div className="flex">
//                   {[...Array(5)].map((_, i) => (
//                     <Star
//                       key={i}
//                       className={`h-3 w-3 ${
//                         i < Math.floor(parseFloat(product.rating))
//                           ? 'fill-yellow-400 text-yellow-400'
//                           : 'text-gray-300'
//                       }`}
//                     />
//                   ))}
//                 </div>
//                 <span className="text-xs text-muted-foreground">
//                   {product.rating} ({product.reviews})
//                 </span>
//               </div>

//               {/* Price */}
//               <div className="flex items-center gap-2">
//                 <span className="text-lg font-semibold text-foreground">
//                   ${product.price}
//                 </span>
//                 {product.originalPrice > product.price && (
//                   <span className="text-sm text-muted-foreground line-through">
//                     ${product.originalPrice}
//                   </span>
//                 )}
//               </div>
//             </div>
//           </CardContent>

//           <CardFooter className="p-4 pt-0">
//             <Button 
//               className="w-full" 
//               disabled={!product.inStock}
//               variant={product.inStock ? "default" : "outline"}
//             >
//               <ShoppingCart className="h-4 w-4 mr-2" />
//               {product.inStock ? 'Add to Cart' : 'Out of Stock'}
//             </Button>
//           </CardFooter>
//         </Card>
//       ))}
//     </div>
//   );
// };