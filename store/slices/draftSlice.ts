import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DraftState {
  imageBase64: string | null;
  caption: string;
}

const initialState: DraftState = {
  imageBase64: null,
  caption: '',
};

const draftSlice = createSlice({
  name: 'draft',
  initialState,
  reducers: {
    setDraft: (state, action: PayloadAction<{ imageBase64: string | null; caption: string }>) => {
      state.imageBase64 = action.payload.imageBase64;
      state.caption = action.payload.caption;
    },
    clearDraft: (state) => {
      state.imageBase64 = null;
      state.caption = '';
    },
  },
});

export const { setDraft, clearDraft } = draftSlice.actions;
export default draftSlice.reducer;
