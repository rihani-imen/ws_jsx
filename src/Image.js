import product from "./product";

// Composant qui affiche l'image du produit
function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      style={{ width: "100%", marginBottom: "10px" }}
    />
  );
}

export default Image;
