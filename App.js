import React, { useEffect, useState } from 'react';
import {
 SafeAreaView,
 FlatList,
 Text,
 View,
 StyleSheet,
 RefreshControl,
 Image,
} from 'react-native';
import axios from 'axios';
const API_URL =
 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false';
export default function App() {
 const [coins, setCoins] = useState([]);
 const [loading, setLoading] = useState(false);
 const fetchCoins = async () => {
   try {
     setLoading(true);
     const res = await axios.get(API_URL);
     setCoins(res.data);
   } catch (err) {
     console.error('Error fetching data:', err);
   } finally {
     setLoading(false);
   }
 };
 useEffect(() => {
   fetchCoins();
 }, []);
 const renderItem = ({ item }) => (
<View style={styles.item}>
<Image source={{ uri: item.image }} style={styles.logo} />
<Text style={styles.name}>{item.name}</Text>
<Text style={styles.price}>${item.current_price.toFixed(2)}</Text>
<Text
       style={[
         styles.change,
         item.price_change_percentage_24h >= 0
           ? styles.positive
           : styles.negative,
       ]}
>
       {item.price_change_percentage_24h.toFixed(2)}%
</Text>
</View>
 );
 return (
<SafeAreaView style={styles.container}>
<Text style={styles.header}>💰 Crypto Tracker</Text>
<FlatList
       data={coins}
       keyExtractor={(item) => item.id}
       renderItem={renderItem}
       refreshControl={
<RefreshControl refreshing={loading} onRefresh={fetchCoins} />
       }
     />
</SafeAreaView>
 );
}
const styles = StyleSheet.create({
 container: { flex: 1, backgroundColor: '#fff', paddingTop: 40 },
 header: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
 item: {
   flexDirection: 'row',
   alignItems: 'center',
   padding: 15,
   borderBottomWidth: 1,
   borderColor: '#eee'
 },
 logo: { width: 30, height: 30, marginRight: 10 },
 name: { fontSize: 16, fontWeight: '600', flex: 1 },
 price: { fontSize: 16, marginRight: 10 },
 change: { fontSize: 16, fontWeight: 'bold' },
 positive: { color: 'green' },
 negative: { color: 'red' },
});