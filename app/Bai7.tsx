import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Bai7() {
  const [cart, setCart] = React.useState<any>([]);
  const products = [
    { id: "p1", name: "iPhone 17", price: 250000 },
    { id: "p2", name: "Samsung ", price: 220000 },
    { id: "p3", name: "Xiaomi", price: 450000 },
    { id: "p4", name: "oppo", price: 150000 },
  ];
  const saveCart = async (cartItems: any) => {
    try {
      await AsyncStorage.setItem("cart", JSON.stringify(cartItems));
    } catch (error) {
      console.log("Lỗi khi lưu giỏ hàng:", error);
    }
  };

  const loadCart = async () => {
    try {
      const cartString = await AsyncStorage.getItem("cart");
      if (cartString !== null) {
        setCart(JSON.parse(cartString));
      }
    } catch (error) {
      console.log("Lỗi khi đọc giỏ hàng:", error);
    }
  };
  const addToCart = (product: any) => {
    const existingItem = cart.find(
      (item: any) => item.productId === product.id
    );

    let updatedCart;
    if (existingItem) {
      updatedCart = cart.map((item: any) =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...cart,
        {
          productId: product.id,
          name: product.name,
          quantity: 1,
        },
      ];
    }

    setCart(updatedCart);
    saveCart(updatedCart);
  };
  const removeFromCart = (productId: any) => {
    const updatedCart = cart.filter(
      (item: any) => item.productId !== productId
    );
    setCart(updatedCart);
    saveCart(updatedCart);
  };
  useEffect(() => {
    loadCart();
  }, []);

  const renderProduct = ({ item }: { item: any }) => (
    <View style={styles.productItem}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>
          {item.price.toLocaleString()} VNĐ
        </Text>
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => addToCart(item)}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>Thêm vào giỏ</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCartItem = ({ item }: { item: any }) => (
    <View style={styles.cartItem}>
      <View style={styles.cartInfo}>
        <Text style={styles.cartName}>{item.name}</Text>
        <Text style={styles.cartQuantity}>Số lượng: {item.quantity}</Text>
      </View>
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeFromCart(item.productId)}
        activeOpacity={0.8}
      >
        <Text style={styles.removeButtonText}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Sản Phẩm</Text>

        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          style={styles.productList}
          showsVerticalScrollIndicator={false}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Giỏ Hàng ({cart.length} sản phẩm)</Text>

        {cart.length === 0 ? (
          <Text style={styles.emptyCart}>Giỏ hàng trống</Text>
        ) : (
          <FlatList
            data={cart}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.productId}
            style={styles.cartList}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 15,
  },
  productList: {
    maxHeight: 300,
  },
  productItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 5,
  },
  productPrice: {
    fontSize: 14,
    color: "#e74c3c",
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#3498db",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  cartList: {
    maxHeight: 200,
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e8f5e8",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#27ae60",
  },
  cartInfo: {
    flex: 1,
  },
  cartName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 5,
  },
  cartQuantity: {
    fontSize: 14,
    color: "#27ae60",
  },
  removeButton: {
    backgroundColor: "#e74c3c",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButtonText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
  emptyCart: {
    fontSize: 16,
    color: "#95a5a6",
    textAlign: "center",
    fontStyle: "italic",
  },
});
