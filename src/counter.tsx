import { Button, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import { useAppDispatch } from './hooks';
import type { RootState } from './store';
import { decrement, fetchPostsCount, increment } from './counter.slice';

const Counter = () => {
  const dispatch = useAppDispatch();
  const count = useSelector((state: RootState) => state.counter.value);
  const status = useSelector((state: RootState) => state.counter.status);
  const error = useSelector((state: RootState) => state.counter.error);

  return (
    <View>
      <Text>Davis Ariel - 94994</Text>
      {status === 'loading' && <Text>Loading...</Text>}
      {error && <Text>Error: {error}</Text>}
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={() => dispatch(increment())} />
      <Button title="Decrement" onPress={() => dispatch(decrement())} />
      <Button title="Fetch Posts" onPress={() => dispatch(fetchPostsCount())} />
    </View>
  );
};

export default Counter;
