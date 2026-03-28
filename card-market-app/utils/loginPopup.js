import { ref } from 'vue';

const visible = ref(false);

export function useLoginPopup() {
  const show = () => {
    visible.value = true;
  };
  const hide = () => {
    visible.value = false;
  };
  return { visible, show, hide };
}