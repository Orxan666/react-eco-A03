import React from "react";
import "../styles/cart.scss";
import { useDispatch, useSelector } from "react-redux";
import { Col, Container, Row } from "reactstrap";
import { cartActions } from "../redux/slices/cartSlice";
import type { CartItem } from "../redux/slices/cartSlice";
const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalAmount = useSelector((state) => state.cart.totalAmount);


  return (
    <section>
      <Container>
        <Row>
          <Col lg="9">
            {cartItems.length === 0 ? (
              <h1>Sebet bosdur</h1>
            ) : (
              <table className="table bordered">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((pro) => (
                    <Tr item={pro} />
                  ))}
                </tbody>
              </table>
            )}
          </Col>
          <Col lg="3">
            <div>
              <h6 className="d-flex align-items-center justify-content-between">
                Umumi Qiymet
              </h6>
              <span className="fs-4 fw-bold">AZN{totalAmount}</span>
              <p className="fs-6 mt-2">
                taxes and shipping will calculate in checkout
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

const Tr = ({ item }: { item: CartItem }) => {
  const dispatch = useDispatch();

  const deleteProduct = () => {
    dispatch(cartActions.deleteItem(item.id));
  };
  return (
    <tr>
      <td>
        <img src={item.imgUrl} alt="" />
      </td>
      <td>{item.productName}</td>
      <td>{item.price}</td>
      <td>{item.quantity}</td>

      <td>
      <button onClick={deleteProduct} className="btn btn-danger">Delete</button>
      </td>
    </tr>
  );
};

export default Cart;
