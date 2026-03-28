// import React from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Checkbox } from '@/components/ui/checkbox';
// import { Label } from '@/components/ui/label';
// import { Slider } from '@/components/ui/slider';
// import { Badge } from '@/components/ui/badge';
// import { Star, X } from 'lucide-react';

// interface FilterProps {
//   filters: {
//     category: string;
//     priceRange: number[];
//     brand: string;
//     rating: number;
//     inStock: boolean;
//   };
//   onFiltersChange: (filters: any) => void;
// }

// export const ProductFilters: React.FC<FilterProps> = ({ filters, onFiltersChange }) => {
//   const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Toys'];
//   const brands = ['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'Canon'];

//   const updateFilter = (key: string, value: any) => {
//     onFiltersChange({ ...filters, [key]: value });
//   };

//   const clearFilters = () => {
//     onFiltersChange({
//       category: '',
//       priceRange: [0, 1000],
//       brand: '',
//       rating: 0,
//       inStock: false
//     });
//   };

//   const activeFiltersCount = Object.values(filters).filter(v => 
//     v !== '' && v !== 0 && v !== false && !Array.isArray(v)
//   ).length + (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000 ? 1 : 0);

//   return (
//     <div className="space-y-6">
//       {/* Filter Header */}
//       <div className="flex items-center justify-between">
//         <h2 className="text-xl font-semibold text-foreground">Filters</h2>
//         {activeFiltersCount > 0 && (
//           <button 
//             onClick={clearFilters}
//             className="text-sm text-primary hover:underline flex items-center gap-1"
//           >
//             <X className="h-3 w-3" />
//             Clear ({activeFiltersCount})
//           </button>
//         )}
//       </div>

//       {/* Category Filter */}
//       <Card>
//         <CardHeader className="pb-3">
//           <CardTitle className="text-base">Category</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-3">
//           {categories.map((category) => (
//             <div key={category} className="flex items-center space-x-2">
//               <Checkbox
//                 id={category}
//                 checked={filters.category === category}
//                 onCheckedChange={(checked) => 
//                   updateFilter('category', checked ? category : '')
//                 }
//               />
//               <Label htmlFor={category} className="text-sm font-normal">
//                 {category}
//               </Label>
//             </div>
//           ))}
//         </CardContent>
//       </Card>

//       {/* Price Range Filter */}
//       <Card>
//         <CardHeader className="pb-3">
//           <CardTitle className="text-base">Price Range</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="space-y-4">
//             <Slider
//               value={filters.priceRange}
//               onValueChange={(value) => updateFilter('priceRange', value)}
//               max={1000}
//               step={10}
//               className="w-full"
//             />
//             <div className="flex justify-between text-sm text-muted-foreground">
//               <span>${filters.priceRange[0]}</span>
//               <span>${filters.priceRange[1]}</span>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Brand Filter */}
//       <Card>
//         <CardHeader className="pb-3">
//           <CardTitle className="text-base">Brand</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-3">
//           {brands.map((brand) => (
//             <div key={brand} className="flex items-center space-x-2">
//               <Checkbox
//                 id={brand}
//                 checked={filters.brand === brand}
//                 onCheckedChange={(checked) => 
//                   updateFilter('brand', checked ? brand : '')
//                 }
//               />
//               <Label htmlFor={brand} className="text-sm font-normal">
//                 {brand}
//               </Label>
//             </div>
//           ))}
//         </CardContent>
//       </Card>

//       {/* Rating Filter */}
//       <Card>
//         <CardHeader className="pb-3">
//           <CardTitle className="text-base">Customer Rating</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-3">
//           {[4, 3, 2, 1].map((rating) => (
//             <div key={rating} className="flex items-center space-x-2">
//               <Checkbox
//                 id={`rating-${rating}`}
//                 checked={filters.rating === rating}
//                 onCheckedChange={(checked) => 
//                   updateFilter('rating', checked ? rating : 0)
//                 }
//               />
//               <Label htmlFor={`rating-${rating}`} className="flex items-center gap-1 text-sm font-normal">
//                 <div className="flex">
//                   {[...Array(5)].map((_, i) => (
//                     <Star
//                       key={i}
//                       className={`h-3 w-3 ${
//                         i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
//                       }`}
//                     />
//                   ))}
//                 </div>
//                 <span>& up</span>
//               </Label>
//             </div>
//           ))}
//         </CardContent>
//       </Card>

//       {/* Availability Filter */}
//       <Card>
//         <CardHeader className="pb-3">
//           <CardTitle className="text-base">Availability</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id="in-stock"
//               checked={filters.inStock}
//               onCheckedChange={(checked) => updateFilter('inStock', checked)}
//             />
//             <Label htmlFor="in-stock" className="text-sm font-normal">
//               In Stock Only
//             </Label>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Active Filters */}
//       {activeFiltersCount > 0 && (
//         <Card>
//           <CardHeader className="pb-3">
//             <CardTitle className="text-base">Active Filters</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-2">
//             {filters.category && (
//               <Badge variant="secondary" className="flex items-center gap-1 w-fit">
//                 {filters.category}
//                 <X 
//                   className="h-3 w-3 cursor-pointer" 
//                   onClick={() => updateFilter('category', '')}
//                 />
//               </Badge>
//             )}
//             {filters.brand && (
//               <Badge variant="secondary" className="flex items-center gap-1 w-fit">
//                 {filters.brand}
//                 <X 
//                   className="h-3 w-3 cursor-pointer" 
//                   onClick={() => updateFilter('brand', '')}
//                 />
//               </Badge>
//             )}
//             {filters.rating > 0 && (
//               <Badge variant="secondary" className="flex items-center gap-1 w-fit">
//                 {filters.rating}+ stars
//                 <X 
//                   className="h-3 w-3 cursor-pointer" 
//                   onClick={() => updateFilter('rating', 0)}
//                 />
//               </Badge>
//             )}
//             {(filters.priceRange[0] > 0 || filters.priceRange[1] < 1000) && (
//               <Badge variant="secondary" className="flex items-center gap-1 w-fit">
//                 ${filters.priceRange[0]} - ${filters.priceRange[1]}
//                 <X 
//                   className="h-3 w-3 cursor-pointer" 
//                   onClick={() => updateFilter('priceRange', [0, 1000])}
//                 />
//               </Badge>
//             )}
//           </CardContent>
//         </Card>
//       )}
//     </div>
//   );
// };