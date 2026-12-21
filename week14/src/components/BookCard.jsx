function BookCard ({title, img, author, rating, comment}) {
  return (
      <a href="#" className="grid grid-rows-subgrid row-span-5 mb-8 p-4 bg-white shadow rounded hover:scale-[0.97] transition duration-300">
        <div className="overflow-hidden"><img src={img} className="w-full mb-2 object-contain" alt={title} /></div>
        <h2 className="font-bold">{title}</h2>
        <p className="text-gray-600 text-sm">著／{author}</p>
        <p className="text-yellow-500 font-bold">{"★".repeat(rating) + "☆".repeat(5 - rating)}</p>
        <p className="text-gray-600 text-sm">{comment}</p>
      </a>
  );
}

export default BookCard;