// import {ApolloClient, InMemoryCache, createHttpLink} from '@apollo/client';
// import {setContext} from '@apollo/client/link/context';
// import {Platform} from 'react-native';
// import Storage from '../store/storage';

// const httpLink = createHttpLink({
//   uri:
//     Platform.OS === 'ios'
//       ? 'http://localhost:3000/api/graphql'
//       : 'http://10.0.2.2:3000/api/graphql',
// });

// const authLink = setContext((_, {headers}) => {
//   const token = Storage.getItem('token');
//   return {
//     headers: {
//       ...headers,
//       authorization: token ? `Bearer ${token}` : '',
//     },
//   };
// });

// export const client = new ApolloClient({
//   link: authLink.concat(httpLink),
//   cache: new InMemoryCache(),
// });


import {ApolloClient, InMemoryCache} from '@apollo/client';
import {HttpLink} from '@apollo/client/link/http';
import {SetContextLink} from '@apollo/client/link/context';
import {Platform} from 'react-native';
import Storage from '../store/storage';

const httpLink = new HttpLink({
  uri:
    Platform.OS === 'ios'
      ? 'http://localhost:3000/api/graphql'
      : 'http://10.0.2.2:3000/api/graphql',
});

// Note: SetContextLink's callback signature is (prevContext, operation) — flipped vs old setContext
const authLink = new SetContextLink(async (prevContext) => {
  const token = await Storage.getItem('token');
  return {
    headers: {
      ...prevContext.headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  };
});

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
