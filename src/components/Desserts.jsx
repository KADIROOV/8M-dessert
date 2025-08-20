import Cart from "./Cart";

export default function Desserts({ desserts }) {
  return (
    <div className="dessert_container">
      <h1 className="title">Desserts</h1>
      <div className="desserts">
        {desserts.map((dessert) => {
          return <Cart key={dessert.id} dessert={dessert} />;
        })}
      </div>
    </div>
  );
}
