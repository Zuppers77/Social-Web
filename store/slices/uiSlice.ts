import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  message: string;
  actionType: 'DELETE_POST' | 'DELETE_COMMENT' | null;
  actionPayload: any;
}

interface UIState {
  activePostDetailId: number | null;
  activeLikesModalId: number | null;
  confirmDialog: ConfirmDialogState;
}

const initialState: UIState = {
  activePostDetailId: null,
  activeLikesModalId: null,
  confirmDialog: {
    isOpen: false,
    title: '',
    message: '',
    actionType: null,
    actionPayload: null,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openPostDetail: (state, action: PayloadAction<number>) => {
      state.activePostDetailId = action.payload;
    },
    closePostDetail: (state) => {
      state.activePostDetailId = null;
    },
    openLikesModal: (state, action: PayloadAction<number>) => {
      state.activeLikesModalId = action.payload;
    },
    closeLikesModal: (state) => {
      state.activeLikesModalId = null;
    },
    closeAllModals: (state) => {
      state.activePostDetailId = null;
      state.activeLikesModalId = null;
    },
    openConfirmDialog: (state, action: PayloadAction<Omit<ConfirmDialogState, 'isOpen'>>) => {
      state.confirmDialog = {
        isOpen: true,
        ...action.payload,
      };
    },
    closeConfirmDialog: (state) => {
      state.confirmDialog.isOpen = false;
    },
    clearConfirmDialog: (state) => {
      state.confirmDialog = initialState.confirmDialog;
    },
  },
});

export const {
  openPostDetail,
  closePostDetail,
  openLikesModal,
  closeLikesModal,
  closeAllModals,
  openConfirmDialog,
  closeConfirmDialog,
  clearConfirmDialog,
} = uiSlice.actions;

export default uiSlice.reducer;
