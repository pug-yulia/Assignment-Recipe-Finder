import { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Text,
  Image
} from 'react-native';

export default function App() {
  const [ingredient, setIngredient] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = () => {
    setLoading(true);

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`)
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setMeals(data.meals || []);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Ingredient"
        value={ingredient}
        onChangeText={setIngredient}
      />

      <Button title="Find recipes" onPress={handleFetch} />

      {loading && <ActivityIndicator size="large" />}

      <FlatList
        data={meals}
        keyExtractor={item => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.item}>{item.strMeal}</Text>
            <Image
              source={{ uri: item.strMealThumb }}
              style={styles.thumbnail}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 70,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    fontSize: 18,
    marginBottom: 10,
  },
  item: {
    fontSize: 18,
    flex: 1,
    paddingRight: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
  }
});
