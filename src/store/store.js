import { compose, createStore, applyMiddleware } from 'redux';
import logger from 'redux-logger';

import { rootReducer } from './root-reducer';
//The code below is for setting up the Redux store and applying middleware. 
// It uses the `redux-logger` middleware for 
// logging actions and state changes in development mode.
const middleWares = [process.env.NODE_ENV === 'development' && logger].filter(
  Boolean
);

const composedEnhancers = compose(applyMiddleware(...middleWares));

// Create the Redux store using the root reducer and the composed enhancers 
// (middleware).
// The `undefined` argument is for the initial state, which can be set to a 
// specific value if needed.

export const store = createStore(rootReducer, undefined, composedEnhancers);
