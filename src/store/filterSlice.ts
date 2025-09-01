import { createSlice,PayloadAction } from "@reduxjs/toolkit";


export type Filter = 'all' | 'active' | 'completed';


const filterSlice = createSlice({
    name:'filter',
    initialState: 'all' as Filter,
    reducers:{
        setFilter: (state, action:PayloadAction<Filter>) => {
            return action.payload;
        },
    }

})

export const {setFilter} = filterSlice.actions;
export default filterSlice.reducer;