import product from "./product";

// Composant qui affiche le prix du produit
function Price() {
  return <p>Prix : {product.price}</p>;
}

export default Price;
