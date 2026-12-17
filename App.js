import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Pressable,
  Image
} from "react-native";

export default function App() {

  const [service, setService] = useState("");
  const [price, setPrice] = useState("");

  const [subscriptions, setSubscriptions] = useState([
    {
      id: "1",
      name: "Netflix",
      price: 120000,
      renewDate: "15 Juin 2024"
    }
  ]);

  // Ajouter abonnement
  const addSubscription = () => {

    if (!service || !price) return;

    const newSubscription = {
      id: Date.now().toString(),
      name: service,
      price: parseInt(price),
      renewDate: new Date().toLocaleDateString()
    };

    setSubscriptions([
      newSubscription,
      ...subscriptions
    ]);

    setService("");
    setPrice("");
  };

  // Total mensuel
  const totalMonthly = subscriptions.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Gestion des Abonnements
      </Text>

      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/891/891462.png"
        }}
        style={styles.logo}
      />

      <View style={styles.dashboard}>
        <Text>Total mensuel :</Text>
        <Text style={styles.amount}>
          {totalMonthly} GNF
        </Text>
      </View>

      <TextInput
        placeholder="Nom du service"
        value={service}
        onChangeText={setService}
        style={styles.input}
      />

      <TextInput
        placeholder="Prix mensuel"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
        style={styles.input}
      />

      <Pressable
        style={styles.button}
        onPress={addSubscription}
      >
        <Text style={styles.buttonText}>
          Ajouter
        </Text>
      </Pressable>

      <FlatList
        data={subscriptions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.service}>
              {item.name}
            </Text>

            <Text>{item.price} GNF</Text>

            <Text>{item.renewDate}</Text>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
    padding: 20
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1A1A1A"
  },

  logo: {
    width: 90,
    height: 90,
    alignSelf: "center",
    marginBottom: 20
  },

  dashboard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 4
  },

  amount: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0066FF"
  },

  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#DDD"
  },

  button: {
    backgroundColor: "#0066FF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold"
  },

  card: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12
  },

  service: {
    fontSize: 18,
    fontWeight: "bold"
  }

});
