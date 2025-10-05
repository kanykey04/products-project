import {configureStore} from "@reduxjs/toolkit"
import counterReducer from "./counter/counterSlice"

const myStore = configureStore({
    reducer:{
        count: counterReducer
    }
})

export default myStore