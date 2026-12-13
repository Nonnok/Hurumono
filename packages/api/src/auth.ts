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

// URLのクエリ(?a=b)とハッシュ(#a=b)の両方からパラメータを取り出す
// Supabaseはトークンをハッシュ側に付けてリダイレクトしてくる
function getUrlParams(url: string) {
  const params: Record<string, string> = {};
  const parts = url.split(/[?#]/).slice(1);

  for (const part of parts) {
    for (const pair of part.split('&')) {
      const [ key, value = '' ] = pair.split('=').map(
        (s) => decodeURIComponent(s.replace(/\+/g, ' '))
      );
      if (key) params[key] = value;
    }
  }
  return params;
}

// マジックリンクから開かれたURLを受け取り、セッションを作成する
export async function createSessionFromUrl(url: string) {
  const params = getUrlParams(url);

  if ( params.error_description || params.error ) {
    throw new Error(params.error_description ?? params.error);
  }

  const { access_token, refresh_token } = params;
  // トークンを含まないURL(通常の起動など)は何もしない
  if ( !access_token || !refresh_token ) return;

  const { error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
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