// import * as WebBrowser from 'expo-web-browser';
// import * as Linking from 'expo-linking';
import { supabase } from './client';


export async function signInWithEmail(email: string, redirectTo: string) {
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: redirectTo,
    },
  });
  if ( error ) throw error;
}

export async function signInWithTestAccount() {
  const { error } = await supabase.auth.signInWithPassword({
    email: 'test@example.com',
    password: 'test',
  });

  if (error) throw error;
}


// =================================
// ====== Google Login Stash ======
// =================================

// WebBrowser.maybeCompleteAuthSession();

// export async function signInWithGoogle() {
//   const redirectTo = Linking.createURL('/');
//   console.log(redirectTo);

//   const { data, error } = await supabase.auth.signInWithOAuth({
//     provider: 'google',
//     options: {
//       redirectTo,
//       skipBrowserRedirect: true,
//     },
//   });

//   if ( error ) throw error;

//   console.log('OAuth URL:', data.url);

//   const response = await WebBrowser.openAuthSessionAsync(
//     data.url!,
//     redirectTo,
//   );

//   if ( response.type === 'success' ) {
//     const { url } = response;

//     const params = new URLSearchParams(url.split('#')[1]);
//     const access_token = params.get('access_token');
//     const refresh_token = params.get('refresh_token');

//     if ( access_token && refresh_token ) {
//       const { error: sessionError } = await supabase.auth.setSession({
//         access_token,
//         refresh_token,
//       });

//       if ( sessionError ) throw sessionError;
//     }
//   }
// }