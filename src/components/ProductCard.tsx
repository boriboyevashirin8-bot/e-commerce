const ProductCard = ({ product }: { product: any }) => {
    return (
      <div className="card shadow-sm border-0 h-100">
        <img src={product.image} className="card-img-top" alt={product.name} />
        <div className="card-body text-center">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text fw-semibold">${product.price}</p>
          <button className="btn btn-primary w-100">Sotib olish</button>
        </div>
      </div>
    );
  };
  
  export default ProductCard;
  