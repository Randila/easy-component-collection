// interface ProgramCardProps {
//   title: string;
//   description: string;
//   originalPrice?: number;
//   salePrice?: number;
//   image: string;
//   isFree?: boolean;
//   isBestSeller :boolean;
// }

// export default function CourseCard({
//   title,
//   description,
//   originalPrice,
//   salePrice,
//   image,
//   isFree,
//   isBestSeller
// }: ProgramCardProps) {
//   return (
//     <div className="bg-white rounded-xl border border-slate-200 hover:shadow-md transition-all duration-200 p-0 overflow-hidden
//     max-w-1/4">
//       {/* Image */}
//       <div className="relative w-full">
//         <img
//           src={image}
//           alt={title}
//           className="w-full h-full object-cover rounded-t-xl"
//         />
//       </div>

//       {/* Content */}
//       <div className="p-4">
//         {/* Title */}
//         <h3 className="text-xl font-bold text-gray-900 leading-tight">
//           {title}
//         </h3>

//         {/* Description */}
//         <p className="text-gray-600 mt-1 line-clamp-2">{description}</p>

//         {/* Bestseller badge */}
//         <div className={`mt-3 ${isBestSeller ? 'block' : 'hidden'}`}>
//           <span className="inline-block bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
//             Bestseller
//           </span>
//         </div>

//         {/* Rating row */}
//         <div className="flex items-center gap-1 mt-2 text-sm">
//           <span className="font-bold text-yellow-600">4.7</span>
//           <span className="text-gray-600">(12,345 ratings)</span>
//         </div>

//         {/* Course stats */}
//         <div className="text-sm text-gray-600 mt-1">
//           62 total hours • 374 lectures • All Levels
//         </div>

//         {/* Bottom row */}
//         <div className="flex justify-between items-center mt-4">
//           {/* Price */}
//           {isFree ? (
//             <span className="text-xl font-bold text-green-600">Free</span>
//           ) : (
//             <div>
//               <span className="text-xl font-bold text-gray-900">
//                 ${salePrice}
//               </span>
//               <span className="text-gray-500 line-through ml-2">
//                 ${originalPrice}
//               </span>
//             </div>
//           )}
//             <button className="text-purple-700 font-semibold text-sm border border-purple-700 px-3 py-1 rounded hover:bg-purple-50 transition cursor-pointer">
//               View Course
//             </button>
//         </div>
//       </div>
//     </div>
//   );
// }