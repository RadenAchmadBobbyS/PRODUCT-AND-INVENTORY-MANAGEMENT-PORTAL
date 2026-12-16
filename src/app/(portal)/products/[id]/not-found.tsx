export default function ProductNotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Product Not Found</h1>
      <p className="text-gray-600">
        The product you are looking for does not exist or has been removed.
      </p>
    </div>
  );
}
