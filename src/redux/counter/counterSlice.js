import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name:"counter",
    initialState: {
        timer: 2
    },
    reducers: {
        addTimer: (state) => {
            state.timer += 1   
        },
        addMinus: (state) =>{
            state.timer -= 1
        },
        addText: (state,action) => {
            state.text = action.payload
        }
    }
})

export const {addTimer,addText} = counterSlice.actions;
export default counterSlice.reducer;