import { createAuthClient } from "better-auth/vue";

const authClient = createAuthClient();

export const useAuthStore = defineStore("useAuthStore", () => {
  const session = ref<Awaited<ReturnType<typeof authClient.useSession>> | null>(null);
  async function init() {
    const data = authClient.useSession(useFetch);
    session.value = data;
  }
  init();

  const user = computed(() => session.value?.data?.user);

  const loading = computed(
    () => session.value.isPending || session.value.isRefetching,
  );

  async function signOut() {
    await authClient.signOut();
    navigateTo("/");
  }

  async function signIn() {
    loading.value = true;
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/dashboard",
      errorCallbackURL: "/error",
    });
    loading.value = false;
  }
  return {
    loading,
    signIn,
    signOut,
    user,
  };
});
