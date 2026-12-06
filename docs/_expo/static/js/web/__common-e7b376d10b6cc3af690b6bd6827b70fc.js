__d(function(g,r,i,a,m,e,d){"use strict";function t(t,n){return Object.keys(t).forEach(function(c){"default"===c||Object.prototype.hasOwnProperty.call(n,c)||Object.defineProperty(n,c,{enumerable:!0,get:function(){return t[c]}})}),t}Object.defineProperty(e,"__esModule",{value:!0}),r(d[0]),t(r(d[1]),e),t(r(d[2]),e),t(r(d[3]),e),t(r(d[4]),e)},767,[1360,1361,1371,1372,1374]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"HydrationBoundary",{enumerable:!0,get:function(){return n.HydrationBoundary}}),Object.defineProperty(e,"IsRestoringProvider",{enumerable:!0,get:function(){return u.IsRestoringProvider}}),Object.defineProperty(e,"QueryClientContext",{enumerable:!0,get:function(){return t.QueryClientContext}}),Object.defineProperty(e,"QueryClientProvider",{enumerable:!0,get:function(){return t.QueryClientProvider}}),Object.defineProperty(e,"QueryErrorResetBoundary",{enumerable:!0,get:function(){return o.QueryErrorResetBoundary}}),Object.defineProperty(e,"infiniteQueryOptions",{enumerable:!0,get:function(){return P.infiniteQueryOptions}}),Object.defineProperty(e,"mutationOptions",{enumerable:!0,get:function(){return h.mutationOptions}}),Object.defineProperty(e,"queryOptions",{enumerable:!0,get:function(){return O.queryOptions}}),Object.defineProperty(e,"useInfiniteQuery",{enumerable:!0,get:function(){return C.useInfiniteQuery}}),Object.defineProperty(e,"useIsFetching",{enumerable:!0,get:function(){return Q.useIsFetching}}),Object.defineProperty(e,"useIsMutating",{enumerable:!0,get:function(){return j.useIsMutating}}),Object.defineProperty(e,"useIsRestoring",{enumerable:!0,get:function(){return u.useIsRestoring}}),Object.defineProperty(e,"useMutation",{enumerable:!0,get:function(){return I.useMutation}}),Object.defineProperty(e,"useMutationState",{enumerable:!0,get:function(){return j.useMutationState}}),Object.defineProperty(e,"usePrefetchInfiniteQuery",{enumerable:!0,get:function(){return l.usePrefetchInfiniteQuery}}),Object.defineProperty(e,"usePrefetchQuery",{enumerable:!0,get:function(){return p.usePrefetchQuery}}),Object.defineProperty(e,"useQueries",{enumerable:!0,get:function(){return s.useQueries}}),Object.defineProperty(e,"useQuery",{enumerable:!0,get:function(){return f.useQuery}}),Object.defineProperty(e,"useQueryClient",{enumerable:!0,get:function(){return t.useQueryClient}}),Object.defineProperty(e,"useQueryErrorResetBoundary",{enumerable:!0,get:function(){return o.useQueryErrorResetBoundary}}),Object.defineProperty(e,"useSuspenseInfiniteQuery",{enumerable:!0,get:function(){return y.useSuspenseInfiniteQuery}}),Object.defineProperty(e,"useSuspenseQueries",{enumerable:!0,get:function(){return b.useSuspenseQueries}}),Object.defineProperty(e,"useSuspenseQuery",{enumerable:!0,get:function(){return c.useSuspenseQuery}});var t=r(d[0]),n=r(d[1]),u=r(d[2]),o=r(d[3]),s=r(d[4]),f=r(d[5]),c=r(d[6]),y=r(d[7]),b=r(d[8]),p=r(d[9]),l=r(d[10]),O=r(d[11]),P=r(d[12]),Q=r(d[13]),j=r(d[14]),I=r(d[15]),h=r(d[16]),C=r(d[17]),R=r(d[18]);Object.keys(R).forEach(function(t){'default'===t||Object.prototype.hasOwnProperty.call(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:function(){return R[t]}})})},1283,[1393,1394,1420,1421,1422,1425,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1395]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.AuthProvider=function({children:c}){const[h,l]=(0,t.useState)(null),[f,v]=(0,t.useState)('loading');return(0,t.useEffect)(()=>{const t=(0,u.onAuthStateChanged)(n.auth,t=>{l(t),v(t?'signed-in':'signed-out')});return t},[]),(0,s.jsx)(o.Provider,{value:{user:h,status:f},children:c})},e.useAuth=function(){const u=(0,t.useContext)(o);if(!u)throw new Error('useAuth must be used inside <AuthProvider>');return u};var t=r(d[0]),u=r(d[1]),n=r(d[2]),s=r(d[3]);const o=(0,t.createContext)(void 0)},1284,[12,1381,1358,6]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.signUp=function(n,u){return(0,t.createUserWithEmailAndPassword)(s.auth,n.trim(),u)},e.signIn=function(n,u){return(0,t.signInWithEmailAndPassword)(s.auth,n.trim(),u)},e.signOutUser=function(){return(0,t.signOut)(s.auth)},e.authErrorMessage=function(t){switch(t){case'auth/invalid-email':return'Enter a valid email';case'auth/missing-password':return'Enter your password';case'auth/weak-password':return'Password must be at least 6 characters';case'auth/email-already-in-use':return'This email is already registered';case'auth/invalid-credential':case'auth/wrong-password':case'auth/user-not-found':return'Wrong email or password';case'auth/too-many-requests':return'Too many attempts. Try again later';default:return'Something went wrong. Try again'}};var t=r(d[0]),s=r(d[1])},1285,[1381,1358]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})})},1357,[1391]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"app",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"db",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"auth",{enumerable:!0,get:function(){return b}});var t=r(d[0]),n=r(d[1]),c=r(d[2]),p=r(d[3]);const s=(0,t.initializeApp)({apiKey:'AIzaSyB4DMOYDodYqUo0N0f92PCNQqE0XvfS9qw',authDomain:'iwamad-chat-6969c.firebaseapp.com',databaseURL:'https://iwamad-chat-6969c-default-rtdb.europe-west1.firebasedatabase.app',projectId:'iwamad-chat-6969c',storageBucket:'iwamad-chat-6969c.firebasestorage.app',messagingSenderId:'166127463130',appId:'1:166127463130:web:f4e415a9bba56a00d553e3'}),u=(0,n.getDatabase)(s),b=(0,c.initializeAuth)(s,{persistence:p.persistence})},1358,[1359,1357,1381,1392]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})});
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
(0,t.registerVersion)("firebase","13.4.0",'app')},1359,[1384]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},1360,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var u in n)Object.defineProperty(t,u,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,u).get})})(e,{get Badge(){return D.Badge},get DarkTheme(){return y.DarkTheme},get DefaultTheme(){return _.DefaultTheme},get ErrorBoundary(){return v.ErrorBoundary},get ExperimentalStack(){return U.ExperimentalStack},get ExpoRoot(){return c.ExpoRoot},get Icon(){return D.Icon},get IsWithinNativeNavigator(){return x.IsWithinNativeNavigator},get Label(){return D.Label},get LocaleProvider(){return I.LocaleProvider},get NativeStackView(){return E.NativeStackView},get NavigationAwareActivity(){return R.NavigationAwareActivity},get Navigator(){return t.Navigator},get RouterActionHandling(){return W.RouterActionHandling},get Sitemap(){return b.Sitemap},get Slot(){return t.Slot},get SplashScreen(){return S},get StackRouter(){return W.StackRouter},get SuspenseFallback(){return f.SuspenseFallback},get TabRouter(){return W.TabRouter},get Tabs(){return M.Tabs},get ThemeProvider(){return T.ThemeProvider},get Unmatched(){return l.Unmatched},get VectorIcon(){return D.VectorIcon},get attachRouteState(){return W.attachRouteState},get createBaseStackProps(){return C.createBaseStackProps},get createBaseTabProps(){return H.createBaseTabProps},get createNativeStackProps(){return j.createNativeStackProps},get createStandardRouterNavigator(){return x.createStandardRouterNavigator},get enableLegacyHeaderAppearance(){return F.enableLegacyHeaderAppearance},get extendRouter(){return W.extendRouter},get extendRouterActions(){return W.extendRouterActions},get integrateWithRouter(){return x.integrateWithRouter},get isActionHandled(){return W.isActionHandled},get router(){return u.router},get unstable_PerformanceObserver(){return G.unstable_PerformanceObserver},get unstable_createStandardRouterNavigator(){return x.unstable_createStandardRouterNavigator},get unstable_enablePerformanceIntegration(){return G.unstable_enablePerformanceIntegration},get unstable_integrateWithRouter(){return x.unstable_integrateWithRouter},get unstable_performance(){return G.unstable_performance},get unstable_useIsNavigating(){return o.useIsNavigating},get unstable_useReconcileTabHistory(){return B.useReconcileTabHistory},get useCanDismiss(){return n.useCanDismiss},get useCanGoBack(){return n.useCanGoBack},get useCurrentRouteInfo(){return n.useCurrentRouteInfo},get useFocusEffect(){return h.useFocusEffect},get useGlobalSearchParams(){return n.useGlobalSearchParams},get useIsFocused(){return N.useIsFocused},get useLoaderData(){return n.useLoaderData},get useLocalSearchParams(){return n.useLocalSearchParams},get useNavigation(){return P.useNavigation},get useNavigationContainerRef(){return n.useNavigationContainerRef},get usePathname(){return n.usePathname},get usePreventRemove(){return L.usePreventRemove},get useRootNavigation(){return n.useRootNavigation},get useRootNavigationState(){return n.useRootNavigationState},get useRoute(){return A.useRoute},get useRoutePath(){return O.useRoutePath},get useRouter(){return n.useRouter},get useScrollToTop(){return w.useScrollToTop},get useSegments(){return n.useSegments},get useSitemap(){return p.useSitemap},get useTheme(){return k.useTheme},get useUnstableGlobalHref(){return n.useUnstableGlobalHref},get withLayoutContext(){return s.withLayoutContext}});const t=r(d[0]),n=r(d[1]),u=r(d[2]),o=r(d[3]),s=r(d[4]),c=r(d[5]),l=r(d[6]),b=r(d[7]),p=r(d[8]),v=r(d[9]),f=r(d[10]),R=r(d[11]),S=q(r(d[12])),P=r(d[13]),h=r(d[14]),N=r(d[15]),y=r(d[16]),_=r(d[17]),T=r(d[18]),k=r(d[19]),I=r(d[20]),O=r(d[21]),w=r(d[22]),A=r(d[23]),L=r(d[24]),D=r(d[25]),x=r(d[26]),B=r(d[27]),C=r(d[28]),H=r(d[29]),j=r(d[30]),W=r(d[31]),E=r(d[32]),F=r(d[33]),G=r(d[34]),M=r(d[35]),U=r(d[36]);function V(t){if("function"!=typeof WeakMap)return null;var n=new WeakMap,u=new WeakMap;return(V=function(t){return t?u:n})(t)}function q(t,n){if(!n&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var u=V(n);if(u&&u.has(t))return u.get(t);var o={__proto__:null},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var c in t)if("default"!==c&&Object.prototype.hasOwnProperty.call(t,c)){var l=s?Object.getOwnPropertyDescriptor(t,c):null;l&&(l.get||l.set)?Object.defineProperty(o,c,l):o[c]=t[c]}return o.default=t,u&&u.set(t,o),o}},1361,[679,402,496,1362,697,14,751,742,745,1363,649,647,652,517,521,526,465,467,431,432,1364,472,473,462,460,508,696,642,710,1365,709,341,688,693,361,1366,1369]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(){const t=r(d[0]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"useIsNavigating",{enumerable:!0,get:function(){return u}});const t=r(d[1]);function u(){return(0,n().use)(t.NavigationPendingContext)}},1362,[12,358]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const o=r(d[0]);return t=function(){return o},o}function o(){const t=r(d[1]);return o=function(){return t},t}function n(){const t=r(d[2]);return n=function(){return t},t}function l(){const t=r(d[3]);return l=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"ErrorBoundary",{enumerable:!0,get:function(){return f}});r(d[4]);const s=r(d[5]),c=r(d[6]),u=r(d[7]);function h({error:o}){return(0,t().jsxs)(n().View,{style:{marginBottom:12,gap:4,flexWrap:'wrap'},children:[(0,t().jsx)(n().Text,{role:"heading","aria-level":1,style:y.title,children:"Something went wrong"}),(0,t().jsxs)(n().Text,{testID:"router_error_message",role:"heading","aria-level":2,style:y.errorMessage,children:["Error: ",o.message]})]})}function f({error:f,retry:x}){const w=(0,o().use)(s.BottomTabBarHeightContext)?n().View:l().SafeAreaView,S=f instanceof c.ReactServerError;return(0,t().jsx)(n().View,{style:y.container,children:(0,t().jsxs)(w,{style:{flex:1,gap:8,maxWidth:720,marginHorizontal:'auto'},children:[S?(0,t().jsx)(b,{error:f}):(0,t().jsx)(h,{error:f}),(0,t().jsx)(n().View,{style:{flex:1}}),!1,(0,t().jsx)(u.Pressable,{testID:"router_error_retry",onPress:x,children:({hovered:o,pressed:l})=>(0,t().jsx)(n().View,{style:[y.buttonInner,(o||l)&&{backgroundColor:'white'}],children:(0,t().jsx)(n().Text,{style:[y.buttonText,{color:o||l?'black':'white'}],children:"Retry"})})})]})})}const x={404:'NOT_FOUND',500:'INTERNAL_SERVER_ERROR',503:'SERVICE_UNAVAILABLE',504:'GATEWAY_TIMEOUT'};function b({error:o}){let l=String(o.statusCode);l+=': '+(x[o.statusCode]??'Server Error');const s=o.headers.get('cf-ray'),c=o.headers.get('Date');return(0,t().jsxs)(n().View,{style:{padding:12,gap:8},children:[(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:{fontSize:n().Platform.select({web:24,default:16}),fontWeight:'bold',marginBottom:4,color:'white'},children:l}),(0,t().jsx)(n().ScrollView,{style:{borderColor:'rgba(255,255,255,0.5)',borderTopWidth:n().StyleSheet.hairlineWidth,borderBottomWidth:n().StyleSheet.hairlineWidth,maxHeight:150},contentContainerStyle:{paddingVertical:4},children:(0,t().jsx)(n().Text,{testID:"router_error_message",selectable:!0,allowFontScaling:!0,style:{color:'white'},children:o.message})}),(0,t().jsx)(w,{title:"Code",right:o.statusCode}),s&&(0,t().jsx)(w,{title:"ID",right:s}),c&&(0,t().jsx)(w,{title:"Date",right:c}),o.url&&(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:{fontSize:14,opacity:.5,color:'white'},children:o.url})]})}function w({title:o,right:l}){const s={fontSize:16,color:'white'};return(0,t().jsxs)(n().View,{style:{flexDirection:'row',justifyContent:'space-between'},children:[(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:s,children:o}),l&&(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:[s,y.code],children:l})]})}const y=n().StyleSheet.create({container:{flex:1,backgroundColor:'black',padding:24,alignItems:'stretch',justifyContent:'center'},title:{color:'white',fontSize:n().Platform.select({web:32,default:24}),fontWeight:'bold'},buttonText:{fontSize:18,fontWeight:'bold',color:'black',...n().Platform.select({web:{transitionDuration:'100ms'}})},buttonInner:{...n().Platform.select({web:{transitionDuration:'100ms'}}),paddingVertical:12,paddingHorizontal:24,borderColor:'white',borderWidth:2,marginLeft:8,justifyContent:'center',alignItems:'center'},code:{fontFamily:n().Platform.select({default:'Courier',ios:'Courier New',android:'monospace'}),fontWeight:'500'},errorMessage:{color:'white',fontSize:16},subtitle:{color:'white',fontSize:14,marginBottom:12},link:{color:'rgba(255,255,255,0.4)',textDecorationStyle:'solid',textDecorationLine:'underline',fontSize:14,textAlign:'center'}})},1363,[6,12,15,271,492,529,651,744]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(){const t=r(d[0]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"LocaleProvider",{enumerable:!0,get:function(){return o}});const t=r(d[1]);function o({direction:o,children:c}){return(0,n().jsx)(t.LocaleDirContext.Provider,{value:o,children:c})}},1364,[6,413]);
__d(function(g,r,i,a,m,e,d){"use strict";function t({dispatch:t,isPreloaded:o,isRemovalPrevented:n,state:s}){return{isPreloaded:o,isRemovalPrevented:n,routeNames:s.routeNames,preload:o=>t({type:'PRELOAD',payload:{name:o}})}}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"createBaseTabProps",{enumerable:!0,get:function(){return t}})},1365,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,o){for(var n in o)Object.defineProperty(t,n,{enumerable:!0,get:Object.getOwnPropertyDescriptor(o,n).get})})(e,{get BottomTabBar(){return n.BottomTabBar},get BottomTabBarHeightCallbackContext(){return n.BottomTabBarHeightCallbackContext},get BottomTabBarHeightContext(){return n.BottomTabBarHeightContext},get BottomTabView(){return n.BottomTabView},get SceneStyleInterpolators(){return u},get Tabs(){return n.default},get TransitionPresets(){return c},get TransitionSpecs(){return f},get createJSTabsProps(){return n.createJSTabsProps},get createStandardBottomTabNavigator(){return n.createStandardBottomTabNavigator},get default(){return s},get useBottomTabBarHeight(){return n.useBottomTabBarHeight}});const t=r(d[0]),o=r(d[1]),n=b(r(d[2])),u=b(r(d[3])),c=b(r(d[4])),f=b(r(d[5]));function l(t){if("function"!=typeof WeakMap)return null;var o=new WeakMap,n=new WeakMap;return(l=function(t){return t?n:o})(t)}function b(t,o){if(!o&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var n=l(o);if(n&&n.has(t))return n.get(t);var u={__proto__:null},c=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var f in t)if("default"!==f&&Object.prototype.hasOwnProperty.call(t,f)){var b=c?Object.getOwnPropertyDescriptor(t,f):null;b&&(b.get||b.set)?Object.defineProperty(u,f,b):u[f]=t[f]}return u.default=t,n&&n.set(t,u),u}n.default.Screen=o.Screen,n.default.Protected=t.Protected;const s=n.default},1366,[703,704,1367,530,531,532]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const n=r(d[0]);return t=function(){return n},n}function n(){const t=r(d[1]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get createJSTabsProps(){return h},get default(){return y}});const o=r(d[2]),s=r(d[3]),c=r(d[4]),u=r(d[5]),p=r(d[6]),f=r(d[7]);var l,b;function h(t){const{dispatch:n,state:o}=t;return{...(0,f.createBaseTabProps)(t),popNestedStackToTop:t=>{const s=o.routes.find(n=>n.key===t)?.state;s?.key&&n({...c.StackActions.popToTop(),target:s.key})}}}l=r(d[8]),b=e,Object.keys(l).forEach(function(t){"default"===t||Object.prototype.hasOwnProperty.call(b,t)||Object.defineProperty(b,t,{enumerable:!0,get:function(){return l[t]}})});const y=(0,u.integrateWithRouter)(s.createStandardBottomTabNavigator,c.TabRouter,{activityDefaultThreshold:1,processDescriptors:p.appendMissingPlaceholderTabDescriptors,processState:p.appendMissingPlaceholderTabRoutes,createProps:h,processScreens:s=>s.map(s=>{if('function'!=typeof s.options&&void 0!==s.options?.href){const{href:c,...u}=s.options;if(u.tabBarButton)throw new Error('Cannot use `href` and `tabBarButton` together.');return null===c?{...s,options:{...u,hidden:!0}}:{...s,options:{...u,tabBarButton:s=>{const u='web'===n().Platform.OS?s.children:(0,t().jsx)(n().Pressable,{children:s.children});return(0,t().jsx)(o.Link,{...s,style:[{display:'flex'},s.style],href:c,asChild:'web'!==n().Platform.OS,children:u})}}}}return s})})},1367,[6,15,492,637,411,696,1368,1365,529]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t,n,o){const s=n.routeNames.filter(t=>!n.routes.some(n=>n.name===t));if(0===s.length)return t;const u=s.reduce((t,n)=>(t[n]=o({key:void 0,name:n}),t),{});return{...t,...u}}function n(t,n){if(!t.routeNames.some(n=>!t.routes.some(t=>t.name===n)))return t;const s=t.routes[t.index]?.key,u=t.routeNames.map(s=>{const u=t.routes.find(t=>t.name===s);return u||o(s,n)}),c=Math.max(0,u.findIndex(t=>t.key===s));return{...t,index:c,routes:u}}function o(t,n){const o=n[t];if(!o)throw new Error(`Could not find a descriptor for route "${t}". This is most likely a bug in expo-router. Please report it at https://github.com/expo/expo/issues.`);return{...o.route,key:t,name:t}}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get appendMissingPlaceholderTabDescriptors(){return t},get appendMissingPlaceholderTabRoutes(){return n}})},1368,[]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const n=r(d[0]);return t=function(){return n},n}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var u in n)Object.defineProperty(t,u,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,u).get})})(e,{get ExperimentalStack(){return c},get default(){return o}});const n=u(r(d[1]));function u(t){return t&&t.__esModule?t:{default:t}}const c=Object.assign(u=>(0,t().jsx)(n.default,{...u}),{Screen:n.default.Screen,Protected:n.default.Protected}),o=c},1369,[6,1370]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,u){for(var n in u)Object.defineProperty(t,n,{enumerable:!0,get:Object.getOwnPropertyDescriptor(u,n).get})})(e,{get Stack(){return t.default},get default(){return l}});const t=c(r(d[0])),u=r(d[1]),n=r(d[2]);function c(t){return t&&t.__esModule?t:{default:t}}t.default.Screen=u.StackScreen,t.default.Header=u.StackHeader,t.default.Title=u.StackTitle,t.default.Toolbar=n.StackToolbar;const l=t.default},1370,[680,713,718]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return t.default}});const t=o((n=r(d[0]),u=e,Object.keys(n).forEach(function(t){"default"===t||Object.prototype.hasOwnProperty.call(u,t)||Object.defineProperty(u,t,{enumerable:!0,get:function(){return n[t]}})}),n));var n,u;function o(t){return t&&t.__esModule?t:{default:t}}},1371,[1370]);
__d(function(g,r,i,a,m,e,d){"use strict";var t,n;Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get useIsPreview(){return s.useIsPreview},get usePreventZoomTransitionDismissal(){return o.usePreventZoomTransitionDismissal}}),t=r(d[0]),n=e,Object.keys(t).forEach(function(o){"default"===o||Object.prototype.hasOwnProperty.call(n,o)||Object.defineProperty(n,o,{enumerable:!0,get:function(){return t[o]}})});const o=r(d[1]),s=r(d[2])},1372,[492,1373,404]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(n){}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"usePreventZoomTransitionDismissal",{enumerable:!0,get:function(){return n}})},1373,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"Color",{enumerable:!0,get:function(){return y}});r(d[0]);function t(t,n){return Object.keys(t).forEach(function(u){"default"===u||Object.prototype.hasOwnProperty.call(n,u)||Object.defineProperty(n,u,{enumerable:!0,get:function(){return t[u]}})}),t}t(r(d[1]),e),t(r(d[2]),e),t(r(d[3]),e),t(r(d[4]),e),t(r(d[5]),e);const n=new Proxy({},{get:(t,n)=>null}),u=new Proxy({},{get:(t,n)=>null}),o=new Proxy({},{get:(t,n)=>null}),l=new Proxy({},{get:(t,n)=>null}),c=new Proxy({get attr(){return u},get material(){return o},get dynamic(){return l}},{get:(t,n)=>n in t?t[n]:null}),y={get ios(){return n},get android(){return c}}},1374,[1375,1376,1377,1378,1379,1380]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t){return null}function n(t){return null}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get Material3Color(){return n},get Material3DynamicColor(){return t}})},1375,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},1376,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},1377,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},1378,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},1379,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},1380,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})})},1381,[1382]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"ActionCodeOperation",{enumerable:!0,get:function(){return t.A}}),Object.defineProperty(e,"ActionCodeURL",{enumerable:!0,get:function(){return t.a}}),Object.defineProperty(e,"AuthCredential",{enumerable:!0,get:function(){return t.b}}),Object.defineProperty(e,"AuthErrorCodes",{enumerable:!0,get:function(){return t.c}}),Object.defineProperty(e,"EmailAuthCredential",{enumerable:!0,get:function(){return t.E}}),Object.defineProperty(e,"EmailAuthProvider",{enumerable:!0,get:function(){return t.d}}),Object.defineProperty(e,"FacebookAuthProvider",{enumerable:!0,get:function(){return t.F}}),Object.defineProperty(e,"FactorId",{enumerable:!0,get:function(){return t.e}}),Object.defineProperty(e,"GithubAuthProvider",{enumerable:!0,get:function(){return t.G}}),Object.defineProperty(e,"GoogleAuthProvider",{enumerable:!0,get:function(){return t.f}}),Object.defineProperty(e,"OAuthCredential",{enumerable:!0,get:function(){return t.O}}),Object.defineProperty(e,"OAuthProvider",{enumerable:!0,get:function(){return t.g}}),Object.defineProperty(e,"OperationType",{enumerable:!0,get:function(){return t.h}}),Object.defineProperty(e,"PhoneAuthCredential",{enumerable:!0,get:function(){return t.P}}),Object.defineProperty(e,"PhoneAuthProvider",{enumerable:!0,get:function(){return t.i}}),Object.defineProperty(e,"PhoneMultiFactorGenerator",{enumerable:!0,get:function(){return t.j}}),Object.defineProperty(e,"ProviderId",{enumerable:!0,get:function(){return t.k}}),Object.defineProperty(e,"RecaptchaVerifier",{enumerable:!0,get:function(){return t.R}}),Object.defineProperty(e,"SAMLAuthProvider",{enumerable:!0,get:function(){return t.S}}),Object.defineProperty(e,"SignInMethod",{enumerable:!0,get:function(){return t.l}}),Object.defineProperty(e,"TotpMultiFactorGenerator",{enumerable:!0,get:function(){return t.T}}),Object.defineProperty(e,"TotpSecret",{enumerable:!0,get:function(){return t.m}}),Object.defineProperty(e,"TwitterAuthProvider",{enumerable:!0,get:function(){return t.n}}),Object.defineProperty(e,"applyActionCode",{enumerable:!0,get:function(){return t.o}}),Object.defineProperty(e,"beforeAuthStateChanged",{enumerable:!0,get:function(){return t.p}}),Object.defineProperty(e,"browserCookiePersistence",{enumerable:!0,get:function(){return t.q}}),Object.defineProperty(e,"browserLocalPersistence",{enumerable:!0,get:function(){return t.r}}),Object.defineProperty(e,"browserPopupRedirectResolver",{enumerable:!0,get:function(){return t.s}}),Object.defineProperty(e,"browserSessionPersistence",{enumerable:!0,get:function(){return t.t}}),Object.defineProperty(e,"checkActionCode",{enumerable:!0,get:function(){return t.u}}),Object.defineProperty(e,"confirmPasswordReset",{enumerable:!0,get:function(){return t.v}}),Object.defineProperty(e,"connectAuthEmulator",{enumerable:!0,get:function(){return t.w}}),Object.defineProperty(e,"createUserWithEmailAndPassword",{enumerable:!0,get:function(){return t.x}}),Object.defineProperty(e,"debugErrorMap",{enumerable:!0,get:function(){return t.y}}),Object.defineProperty(e,"deleteUser",{enumerable:!0,get:function(){return t.z}}),Object.defineProperty(e,"fetchSignInMethodsForEmail",{enumerable:!0,get:function(){return t.B}}),Object.defineProperty(e,"getAdditionalUserInfo",{enumerable:!0,get:function(){return t.C}}),Object.defineProperty(e,"getAuth",{enumerable:!0,get:function(){return t.D}}),Object.defineProperty(e,"getIdToken",{enumerable:!0,get:function(){return t.H}}),Object.defineProperty(e,"getIdTokenResult",{enumerable:!0,get:function(){return t.I}}),Object.defineProperty(e,"getMultiFactorResolver",{enumerable:!0,get:function(){return t.J}}),Object.defineProperty(e,"getRedirectResult",{enumerable:!0,get:function(){return t.K}}),Object.defineProperty(e,"inMemoryPersistence",{enumerable:!0,get:function(){return t.L}}),Object.defineProperty(e,"indexedDBLocalPersistence",{enumerable:!0,get:function(){return t.M}}),Object.defineProperty(e,"initializeAuth",{enumerable:!0,get:function(){return t.N}}),Object.defineProperty(e,"initializeRecaptchaConfig",{enumerable:!0,get:function(){return t.Q}}),Object.defineProperty(e,"isSignInWithEmailLink",{enumerable:!0,get:function(){return t.U}}),Object.defineProperty(e,"linkWithCredential",{enumerable:!0,get:function(){return t.V}}),Object.defineProperty(e,"linkWithPhoneNumber",{enumerable:!0,get:function(){return t.W}}),Object.defineProperty(e,"linkWithPopup",{enumerable:!0,get:function(){return t.X}}),Object.defineProperty(e,"linkWithRedirect",{enumerable:!0,get:function(){return t.Y}}),Object.defineProperty(e,"multiFactor",{enumerable:!0,get:function(){return t.Z}}),Object.defineProperty(e,"onAuthStateChanged",{enumerable:!0,get:function(){return t._}}),Object.defineProperty(e,"onIdTokenChanged",{enumerable:!0,get:function(){return t.$}}),Object.defineProperty(e,"parseActionCodeURL",{enumerable:!0,get:function(){return t.a0}}),Object.defineProperty(e,"prodErrorMap",{enumerable:!0,get:function(){return t.a1}}),Object.defineProperty(e,"reauthenticateWithCredential",{enumerable:!0,get:function(){return t.a2}}),Object.defineProperty(e,"reauthenticateWithPhoneNumber",{enumerable:!0,get:function(){return t.a3}}),Object.defineProperty(e,"reauthenticateWithPopup",{enumerable:!0,get:function(){return t.a4}}),Object.defineProperty(e,"reauthenticateWithRedirect",{enumerable:!0,get:function(){return t.a5}}),Object.defineProperty(e,"reload",{enumerable:!0,get:function(){return t.a6}}),Object.defineProperty(e,"revokeAccessToken",{enumerable:!0,get:function(){return t.a7}}),Object.defineProperty(e,"sendEmailVerification",{enumerable:!0,get:function(){return t.a8}}),Object.defineProperty(e,"sendPasswordResetEmail",{enumerable:!0,get:function(){return t.a9}}),Object.defineProperty(e,"sendSignInLinkToEmail",{enumerable:!0,get:function(){return t.aa}}),Object.defineProperty(e,"setPersistence",{enumerable:!0,get:function(){return t.ab}}),Object.defineProperty(e,"signInAnonymously",{enumerable:!0,get:function(){return t.ac}}),Object.defineProperty(e,"signInWithCredential",{enumerable:!0,get:function(){return t.ad}}),Object.defineProperty(e,"signInWithCustomToken",{enumerable:!0,get:function(){return t.ae}}),Object.defineProperty(e,"signInWithEmailAndPassword",{enumerable:!0,get:function(){return t.af}}),Object.defineProperty(e,"signInWithEmailLink",{enumerable:!0,get:function(){return t.ag}}),Object.defineProperty(e,"signInWithPhoneNumber",{enumerable:!0,get:function(){return t.ah}}),Object.defineProperty(e,"signInWithPopup",{enumerable:!0,get:function(){return t.ai}}),Object.defineProperty(e,"signInWithRedirect",{enumerable:!0,get:function(){return t.aj}}),Object.defineProperty(e,"signOut",{enumerable:!0,get:function(){return t.ak}}),Object.defineProperty(e,"unlink",{enumerable:!0,get:function(){return t.al}}),Object.defineProperty(e,"updateCurrentUser",{enumerable:!0,get:function(){return t.am}}),Object.defineProperty(e,"updateEmail",{enumerable:!0,get:function(){return t.an}}),Object.defineProperty(e,"updatePassword",{enumerable:!0,get:function(){return t.ao}}),Object.defineProperty(e,"updatePhoneNumber",{enumerable:!0,get:function(){return t.ap}}),Object.defineProperty(e,"updateProfile",{enumerable:!0,get:function(){return t.aq}}),Object.defineProperty(e,"useDeviceLanguage",{enumerable:!0,get:function(){return t.ar}}),Object.defineProperty(e,"validatePassword",{enumerable:!0,get:function(){return t.as}}),Object.defineProperty(e,"verifyBeforeUpdateEmail",{enumerable:!0,get:function(){return t.at}}),Object.defineProperty(e,"verifyPasswordResetCode",{enumerable:!0,get:function(){return t.au}});var t=r(d[0]);r(d[1]),r(d[2]),r(d[3]),r(d[4])},1382,[1383,1384,1386,1388,1385]);
__d(function(e,t,n,r,i,s,o){"use strict";Object.defineProperty(s,'__esModule',{value:!0}),Object.defineProperty(s,"$",{enumerable:!0,get:function(){return Qn}}),Object.defineProperty(s,"A",{enumerable:!0,get:function(){return m}}),Object.defineProperty(s,"B",{enumerable:!0,get:function(){return Dn}}),Object.defineProperty(s,"C",{enumerable:!0,get:function(){return Bn}}),Object.defineProperty(s,"D",{enumerable:!0,get:function(){return Cs}}),Object.defineProperty(s,"E",{enumerable:!0,get:function(){return Rt}}),Object.defineProperty(s,"F",{enumerable:!0,get:function(){return $t}}),Object.defineProperty(s,"G",{enumerable:!0,get:function(){return Jt}}),Object.defineProperty(s,"H",{enumerable:!0,get:function(){return oe}}),Object.defineProperty(s,"I",{enumerable:!0,get:function(){return ae}}),Object.defineProperty(s,"J",{enumerable:!0,get:function(){return cr}}),Object.defineProperty(s,"K",{enumerable:!0,get:function(){return Vi}}),Object.defineProperty(s,"L",{enumerable:!0,get:function(){return Se}}),Object.defineProperty(s,"M",{enumerable:!0,get:function(){return Kr}}),Object.defineProperty(s,"N",{enumerable:!0,get:function(){return dt}}),Object.defineProperty(s,"O",{enumerable:!0,get:function(){return Ct}}),Object.defineProperty(s,"P",{enumerable:!0,get:function(){return Ft}}),Object.defineProperty(s,"Q",{enumerable:!0,get:function(){return Yn}}),Object.defineProperty(s,"R",{enumerable:!0,get:function(){return ri}}),Object.defineProperty(s,"S",{enumerable:!0,get:function(){return Xt}}),Object.defineProperty(s,"T",{enumerable:!0,get:function(){return Ts}}),Object.defineProperty(s,"U",{enumerable:!0,get:function(){return Rn}}),Object.defineProperty(s,"V",{enumerable:!0,get:function(){return pn}}),Object.defineProperty(s,"W",{enumerable:!0,get:function(){return ai}}),Object.defineProperty(s,"X",{enumerable:!0,get:function(){return wi}}),Object.defineProperty(s,"Y",{enumerable:!0,get:function(){return ji}}),Object.defineProperty(s,"Z",{enumerable:!0,get:function(){return fr}}),Object.defineProperty(s,"_",{enumerable:!0,get:function(){return er}}),Object.defineProperty(s,"a",{enumerable:!0,get:function(){return Ht}}),Object.defineProperty(s,"a0",{enumerable:!0,get:function(){return qt}}),Object.defineProperty(s,"a1",{enumerable:!0,get:function(){return _}}),Object.defineProperty(s,"a2",{enumerable:!0,get:function(){return fn}}),Object.defineProperty(s,"a3",{enumerable:!0,get:function(){return ci}}),Object.defineProperty(s,"a4",{enumerable:!0,get:function(){return Ti}}),Object.defineProperty(s,"a5",{enumerable:!0,get:function(){return Mi}}),Object.defineProperty(s,"a6",{enumerable:!0,get:function(){return ge}}),Object.defineProperty(s,"a7",{enumerable:!0,get:function(){return ir}}),Object.defineProperty(s,"a8",{enumerable:!0,get:function(){return Ln}}),Object.defineProperty(s,"a9",{enumerable:!0,get:function(){return wn}}),Object.defineProperty(s,"aA",{enumerable:!0,get:function(){return fs}}),Object.defineProperty(s,"aB",{enumerable:!0,get:function(){return Ve}}),Object.defineProperty(s,"aC",{enumerable:!0,get:function(){return P}}),Object.defineProperty(s,"aD",{enumerable:!0,get:function(){return Ki}}),Object.defineProperty(s,"aE",{enumerable:!0,get:function(){return qi}}),Object.defineProperty(s,"aF",{enumerable:!0,get:function(){return Pe}}),Object.defineProperty(s,"aG",{enumerable:!0,get:function(){return ke}}),Object.defineProperty(s,"aH",{enumerable:!0,get:function(){return xi}}),Object.defineProperty(s,"aI",{enumerable:!0,get:function(){return Ri}}),Object.defineProperty(s,"aJ",{enumerable:!0,get:function(){return Oi}}),Object.defineProperty(s,"aK",{enumerable:!0,get:function(){return $e}}),Object.defineProperty(s,"aL",{enumerable:!0,get:function(){return Ke}}),Object.defineProperty(s,"aM",{enumerable:!0,get:function(){return cs}}),Object.defineProperty(s,"aN",{enumerable:!0,get:function(){return V}}),Object.defineProperty(s,"aO",{enumerable:!0,get:function(){return Yt}}),Object.defineProperty(s,"aP",{enumerable:!0,get:function(){return Ee}}),Object.defineProperty(s,"aQ",{enumerable:!0,get:function(){return Sr}}),Object.defineProperty(s,"aR",{enumerable:!0,get:function(){return qe}}),Object.defineProperty(s,"aa",{enumerable:!0,get:function(){return On}}),Object.defineProperty(s,"ab",{enumerable:!0,get:function(){return Jn}}),Object.defineProperty(s,"ac",{enumerable:!0,get:function(){return nn}}),Object.defineProperty(s,"ad",{enumerable:!0,get:function(){return hn}}),Object.defineProperty(s,"ae",{enumerable:!0,get:function(){return gn}}),Object.defineProperty(s,"af",{enumerable:!0,get:function(){return kn}}),Object.defineProperty(s,"ag",{enumerable:!0,get:function(){return Nn}}),Object.defineProperty(s,"ah",{enumerable:!0,get:function(){return oi}}),Object.defineProperty(s,"ai",{enumerable:!0,get:function(){return vi}}),Object.defineProperty(s,"aj",{enumerable:!0,get:function(){return Di}}),Object.defineProperty(s,"ak",{enumerable:!0,get:function(){return rr}}),Object.defineProperty(s,"al",{enumerable:!0,get:function(){return an}}),Object.defineProperty(s,"am",{enumerable:!0,get:function(){return nr}}),Object.defineProperty(s,"an",{enumerable:!0,get:function(){return Fn}}),Object.defineProperty(s,"ao",{enumerable:!0,get:function(){return Vn}}),Object.defineProperty(s,"ap",{enumerable:!0,get:function(){return di}}),Object.defineProperty(s,"aq",{enumerable:!0,get:function(){return jn}}),Object.defineProperty(s,"ar",{enumerable:!0,get:function(){return tr}}),Object.defineProperty(s,"as",{enumerable:!0,get:function(){return Xn}}),Object.defineProperty(s,"at",{enumerable:!0,get:function(){return Mn}}),Object.defineProperty(s,"au",{enumerable:!0,get:function(){return An}}),Object.defineProperty(s,"av",{enumerable:!0,get:function(){return R}}),Object.defineProperty(s,"aw",{enumerable:!0,get:function(){return C}}),Object.defineProperty(s,"ax",{enumerable:!0,get:function(){return Fe}}),Object.defineProperty(s,"ay",{enumerable:!0,get:function(){return Me}}),Object.defineProperty(s,"az",{enumerable:!0,get:function(){return b}}),Object.defineProperty(s,"b",{enumerable:!0,get:function(){return It}}),Object.defineProperty(s,"c",{enumerable:!0,get:function(){return v}}),Object.defineProperty(s,"d",{enumerable:!0,get:function(){return Wt}}),Object.defineProperty(s,"e",{enumerable:!0,get:function(){return l}}),Object.defineProperty(s,"f",{enumerable:!0,get:function(){return Bt}}),Object.defineProperty(s,"g",{enumerable:!0,get:function(){return Kt}}),Object.defineProperty(s,"h",{enumerable:!0,get:function(){return f}}),Object.defineProperty(s,"i",{enumerable:!0,get:function(){return hi}}),Object.defineProperty(s,"j",{enumerable:!0,get:function(){return vs}}),Object.defineProperty(s,"k",{enumerable:!0,get:function(){return h}}),Object.defineProperty(s,"l",{enumerable:!0,get:function(){return p}}),Object.defineProperty(s,"m",{enumerable:!0,get:function(){return Es}}),Object.defineProperty(s,"n",{enumerable:!0,get:function(){return Qt}}),Object.defineProperty(s,"o",{enumerable:!0,get:function(){return bn}}),Object.defineProperty(s,"p",{enumerable:!0,get:function(){return Zn}}),Object.defineProperty(s,"q",{enumerable:!0,get:function(){return wr}}),Object.defineProperty(s,"r",{enumerable:!0,get:function(){return _r}}),Object.defineProperty(s,"s",{enumerable:!0,get:function(){return Is}}),Object.defineProperty(s,"t",{enumerable:!0,get:function(){return br}}),Object.defineProperty(s,"u",{enumerable:!0,get:function(){return Pn}}),Object.defineProperty(s,"v",{enumerable:!0,get:function(){return En}}),Object.defineProperty(s,"w",{enumerable:!0,get:function(){return ht}}),Object.defineProperty(s,"x",{enumerable:!0,get:function(){return Sn}}),Object.defineProperty(s,"y",{enumerable:!0,get:function(){return I}}),Object.defineProperty(s,"z",{enumerable:!0,get:function(){return sr}});var a=t(o[0]),c=t(o[1]),u=t(o[2]),d=t(o[3]);
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const l={PHONE:'phone',TOTP:'totp'},h={FACEBOOK:'facebook.com',GITHUB:'github.com',GOOGLE:'google.com',PASSWORD:'password',PHONE:'phone',TWITTER:'twitter.com'},p={EMAIL_LINK:'emailLink',EMAIL_PASSWORD:'password',FACEBOOK:'facebook.com',GITHUB:'github.com',GOOGLE:'google.com',PHONE:'phone',TWITTER:'twitter.com'},f={LINK:'link',REAUTHENTICATE:'reauthenticate',SIGN_IN:'signIn'},m={EMAIL_SIGNIN:'EMAIL_SIGNIN',PASSWORD_RESET:'PASSWORD_RESET',RECOVER_EMAIL:'RECOVER_EMAIL',REVERT_SECOND_FACTOR_ADDITION:'REVERT_SECOND_FACTOR_ADDITION',VERIFY_AND_CHANGE_EMAIL:'VERIFY_AND_CHANGE_EMAIL',VERIFY_EMAIL:'VERIFY_EMAIL'};function g(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const I=
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(){return{"admin-restricted-operation":'This operation is restricted to administrators only.',"argument-error":'',"app-not-authorized":"This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.","app-not-installed":"The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.","captcha-check-failed":"The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.","code-expired":"The SMS code has expired. Please re-send the verification code to try again.","cordova-not-ready":'Cordova framework is not ready.',"cors-unsupported":'This browser is not supported.',"credential-already-in-use":'This credential is already associated with a different user account.',"custom-token-mismatch":'The custom token corresponds to a different audience.',"requires-recent-login":"This operation is sensitive and requires recent authentication. Log in again before retrying this request.","dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.","dynamic-link-not-activated":"Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.","email-change-needs-verification":'Multi-factor users must always have a verified email.',"email-already-in-use":'The email address is already in use by another account.',"emulator-config-failed":"Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling \"connectAuthEmulator()\" sooner.","expired-action-code":'The action code has expired.',"cancelled-popup-request":'This operation has been cancelled due to another conflicting popup being opened.',"internal-error":'An internal AuthError has occurred.',"invalid-app-credential":"The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.","invalid-app-id":'The mobile app identifier is not registered for the current project.',"invalid-user-token":"This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.","invalid-auth-event":'An internal AuthError has occurred.',"invalid-verification-code":"The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.","invalid-continue-uri":'The continue URL provided in the request is invalid.',"invalid-cordova-configuration":"The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.","invalid-custom-token":'The custom token format is incorrect. Please check the documentation.',"invalid-dynamic-link-domain":'The provided dynamic link domain is not configured or authorized for the current project.',"invalid-email":'The email address is badly formatted.',"invalid-emulator-scheme":'Emulator URL must start with a valid scheme (http:// or https://).',"invalid-api-key":'Your API key is invalid, please check you have copied it correctly.',"invalid-cert-hash":'The SHA-1 certificate hash provided is invalid.',"invalid-credential":'The supplied auth credential is incorrect, malformed or has expired.',"invalid-message-payload":"The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-multi-factor-session":'The request does not contain a valid proof of first factor successful sign-in.',"invalid-oauth-provider":"EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.","invalid-oauth-client-id":"The OAuth client ID provided is either invalid or does not match the specified API key.","unauthorized-domain":"This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.","invalid-action-code":"The action code is invalid. This can happen if the code is malformed, expired, or has already been used.","wrong-password":'The password is invalid or the user does not have a password.',"invalid-persistence-type":'The specified persistence type is invalid. It can only be local, session or none.',"invalid-phone-number":"The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].","invalid-provider-id":'The specified provider ID is invalid.',"invalid-recipient-email":"The email corresponding to this action failed to send as the provided recipient email address is invalid.","invalid-sender":"The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-verification-id":'The verification ID used to create the phone auth credential is invalid.',"invalid-tenant-id":"The Auth instance's tenant ID is invalid.","login-blocked":'Login blocked by user-provided method: {$originalMessage}',"missing-android-pkg-name":'An Android Package Name must be provided if the Android App is required to be installed.',"auth-domain-config-required":"Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.","missing-app-credential":"The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.","missing-verification-code":'The phone auth credential was created with an empty SMS verification code.',"missing-continue-uri":'A continue URL must be provided in the request.',"missing-iframe-start":'An internal AuthError has occurred.',"missing-ios-bundle-id":'An iOS Bundle ID must be provided if an App Store ID is provided.',"missing-or-invalid-nonce":"The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.","missing-password":'A non-empty password must be provided',"missing-multi-factor-info":'No second factor identifier is provided.',"missing-multi-factor-session":'The request is missing proof of first factor successful sign-in.',"missing-phone-number":'To send verification codes, provide a phone number for the recipient.',"missing-verification-id":'The phone auth credential was created with an empty verification ID.',"app-deleted":'This instance of FirebaseApp has been deleted.',"multi-factor-info-not-found":'The user does not have a second factor matching the identifier provided.',"multi-factor-auth-required":'Proof of ownership of a second factor is required to complete sign-in.',"account-exists-with-different-credential":"An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.","network-request-failed":'A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.',"no-auth-event":'An internal AuthError has occurred.',"no-such-provider":'User was not linked to an account with the given provider.',"null-user":"A null user object was provided as the argument for an operation which requires a non-null user object.","operation-not-allowed":"The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.","operation-not-supported-in-this-environment":"This operation is not supported in the environment this application is running on. \"location.protocol\" must be http, https or chrome-extension and web storage must be enabled.","popup-blocked":'Unable to establish a connection with the popup. It may have been blocked by the browser.',"popup-closed-by-user":'The popup has been closed by the user before finalizing the operation.',"provider-already-linked":'User can only be linked to one identity for the given provider.',"quota-exceeded":"The project's quota for this operation has been exceeded.","redirect-cancelled-by-user":'The redirect operation has been cancelled by the user before finalizing.',"redirect-operation-pending":'A redirect sign-in operation is already pending.',"rejected-credential":'The request contains malformed or mismatching credentials.',"second-factor-already-in-use":'The second factor is already enrolled on this account.',"maximum-second-factor-count-exceeded":'The maximum allowed number of second factors on a user has been exceeded.',"tenant-id-mismatch":"The provided tenant ID does not match the Auth instance's tenant ID",timeout:'The operation has timed out.',"user-token-expired":"The user's credential is no longer valid. The user must sign in again.","too-many-requests":"We have blocked all requests from this device due to unusual activity. Try again later.","unauthorized-continue-uri":"The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.","unsupported-first-factor":'Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.',"unsupported-persistence-type":'The current environment does not support the specified persistence type.',"unsupported-tenant-operation":'This operation is not supported in a multi-tenant context.',"unverified-email":'The operation requires a verified email.',"user-cancelled":'The user did not grant your application the permissions it requested.',"user-not-found":"There is no user record corresponding to this identifier. The user may have been deleted.","user-disabled":'The user account has been disabled by an administrator.',"user-mismatch":'The supplied credentials do not correspond to the previously signed in user.',"user-signed-out":'',"weak-password":'The password must be 6 characters long or more.',"web-storage-unsupported":'This browser is not supported or 3rd party cookies and data may be disabled.',"already-initialized":"initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.","missing-recaptcha-token":'The reCAPTCHA token is missing when sending request to the backend.',"invalid-recaptcha-token":'The reCAPTCHA token is invalid when sending request to the backend.',"invalid-recaptcha-action":'The reCAPTCHA action is invalid when sending request to the backend.',"recaptcha-not-enabled":'reCAPTCHA Enterprise integration is not enabled for this project.',"missing-client-type":'The reCAPTCHA client type is missing when sending request to the backend.',"missing-recaptcha-version":'The reCAPTCHA version is missing when sending request to the backend.',"invalid-req-type":'Invalid request parameters.',"invalid-recaptcha-version":'The reCAPTCHA version is invalid when sending request to the backend.',"unsupported-password-policy-schema-version":'The password policy received from the backend uses a schema version that is not supported by this version of the Firebase SDK.',"password-does-not-meet-requirements":'The password does not meet the requirements.',"invalid-hosting-link-domain":"The provided Hosting link domain is not configured in Firebase Hosting or is not owned by the current project. This cannot be a default Hosting domain (`web.app` or `firebaseapp.com`)."}},_=g,y=new c.ErrorFactory('auth','Firebase',{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}),v={ADMIN_ONLY_OPERATION:'auth/admin-restricted-operation',ARGUMENT_ERROR:'auth/argument-error',APP_NOT_AUTHORIZED:'auth/app-not-authorized',APP_NOT_INSTALLED:'auth/app-not-installed',CAPTCHA_CHECK_FAILED:'auth/captcha-check-failed',CODE_EXPIRED:'auth/code-expired',CORDOVA_NOT_READY:'auth/cordova-not-ready',CORS_UNSUPPORTED:'auth/cors-unsupported',CREDENTIAL_ALREADY_IN_USE:'auth/credential-already-in-use',CREDENTIAL_MISMATCH:'auth/custom-token-mismatch',CREDENTIAL_TOO_OLD_LOGIN_AGAIN:'auth/requires-recent-login',DEPENDENT_SDK_INIT_BEFORE_AUTH:'auth/dependent-sdk-initialized-before-auth',DYNAMIC_LINK_NOT_ACTIVATED:'auth/dynamic-link-not-activated',EMAIL_CHANGE_NEEDS_VERIFICATION:'auth/email-change-needs-verification',EMAIL_EXISTS:'auth/email-already-in-use',EMULATOR_CONFIG_FAILED:'auth/emulator-config-failed',EXPIRED_OOB_CODE:'auth/expired-action-code',EXPIRED_POPUP_REQUEST:'auth/cancelled-popup-request',INTERNAL_ERROR:'auth/internal-error',INVALID_API_KEY:'auth/invalid-api-key',INVALID_APP_CREDENTIAL:'auth/invalid-app-credential',INVALID_APP_ID:'auth/invalid-app-id',INVALID_AUTH:'auth/invalid-user-token',INVALID_AUTH_EVENT:'auth/invalid-auth-event',INVALID_CERT_HASH:'auth/invalid-cert-hash',INVALID_CODE:'auth/invalid-verification-code',INVALID_CONTINUE_URI:'auth/invalid-continue-uri',INVALID_CORDOVA_CONFIGURATION:'auth/invalid-cordova-configuration',INVALID_CUSTOM_TOKEN:'auth/invalid-custom-token',INVALID_DYNAMIC_LINK_DOMAIN:'auth/invalid-dynamic-link-domain',INVALID_EMAIL:'auth/invalid-email',INVALID_EMULATOR_SCHEME:'auth/invalid-emulator-scheme',INVALID_IDP_RESPONSE:'auth/invalid-credential',INVALID_LOGIN_CREDENTIALS:'auth/invalid-credential',INVALID_MESSAGE_PAYLOAD:'auth/invalid-message-payload',INVALID_MFA_SESSION:'auth/invalid-multi-factor-session',INVALID_OAUTH_CLIENT_ID:'auth/invalid-oauth-client-id',INVALID_OAUTH_PROVIDER:'auth/invalid-oauth-provider',INVALID_OOB_CODE:'auth/invalid-action-code',INVALID_ORIGIN:'auth/unauthorized-domain',INVALID_PASSWORD:'auth/wrong-password',INVALID_PERSISTENCE:'auth/invalid-persistence-type',INVALID_PHONE_NUMBER:'auth/invalid-phone-number',INVALID_PROVIDER_ID:'auth/invalid-provider-id',INVALID_RECIPIENT_EMAIL:'auth/invalid-recipient-email',INVALID_SENDER:'auth/invalid-sender',INVALID_SESSION_INFO:'auth/invalid-verification-id',INVALID_TENANT_ID:'auth/invalid-tenant-id',MFA_INFO_NOT_FOUND:'auth/multi-factor-info-not-found',MFA_REQUIRED:'auth/multi-factor-auth-required',MISSING_ANDROID_PACKAGE_NAME:'auth/missing-android-pkg-name',MISSING_APP_CREDENTIAL:'auth/missing-app-credential',MISSING_AUTH_DOMAIN:'auth/auth-domain-config-required',MISSING_CODE:'auth/missing-verification-code',MISSING_CONTINUE_URI:'auth/missing-continue-uri',MISSING_IFRAME_START:'auth/missing-iframe-start',MISSING_IOS_BUNDLE_ID:'auth/missing-ios-bundle-id',MISSING_OR_INVALID_NONCE:'auth/missing-or-invalid-nonce',MISSING_MFA_INFO:'auth/missing-multi-factor-info',MISSING_MFA_SESSION:'auth/missing-multi-factor-session',MISSING_PHONE_NUMBER:'auth/missing-phone-number',MISSING_PASSWORD:'auth/missing-password',MISSING_SESSION_INFO:'auth/missing-verification-id',MODULE_DESTROYED:'auth/app-deleted',NEED_CONFIRMATION:'auth/account-exists-with-different-credential',NETWORK_REQUEST_FAILED:'auth/network-request-failed',NULL_USER:'auth/null-user',NO_AUTH_EVENT:'auth/no-auth-event',NO_SUCH_PROVIDER:'auth/no-such-provider',OPERATION_NOT_ALLOWED:'auth/operation-not-allowed',OPERATION_NOT_SUPPORTED:'auth/operation-not-supported-in-this-environment',POPUP_BLOCKED:'auth/popup-blocked',POPUP_CLOSED_BY_USER:'auth/popup-closed-by-user',PROVIDER_ALREADY_LINKED:'auth/provider-already-linked',QUOTA_EXCEEDED:'auth/quota-exceeded',REDIRECT_CANCELLED_BY_USER:'auth/redirect-cancelled-by-user',REDIRECT_OPERATION_PENDING:'auth/redirect-operation-pending',REJECTED_CREDENTIAL:'auth/rejected-credential',SECOND_FACTOR_ALREADY_ENROLLED:'auth/second-factor-already-in-use',SECOND_FACTOR_LIMIT_EXCEEDED:'auth/maximum-second-factor-count-exceeded',TENANT_ID_MISMATCH:'auth/tenant-id-mismatch',TIMEOUT:'auth/timeout',TOKEN_EXPIRED:'auth/user-token-expired',TOO_MANY_ATTEMPTS_TRY_LATER:'auth/too-many-requests',UNAUTHORIZED_DOMAIN:'auth/unauthorized-continue-uri',UNSUPPORTED_FIRST_FACTOR:'auth/unsupported-first-factor',UNSUPPORTED_PERSISTENCE:'auth/unsupported-persistence-type',UNSUPPORTED_TENANT_OPERATION:'auth/unsupported-tenant-operation',UNVERIFIED_EMAIL:'auth/unverified-email',USER_CANCELLED:'auth/user-cancelled',USER_DELETED:'auth/user-not-found',USER_DISABLED:'auth/user-disabled',USER_MISMATCH:'auth/user-mismatch',USER_SIGNED_OUT:'auth/user-signed-out',WEAK_PASSWORD:'auth/weak-password',WEB_STORAGE_UNSUPPORTED:'auth/web-storage-unsupported',ALREADY_INITIALIZED:'auth/already-initialized',RECAPTCHA_NOT_ENABLED:'auth/recaptcha-not-enabled',MISSING_RECAPTCHA_TOKEN:'auth/missing-recaptcha-token',INVALID_RECAPTCHA_TOKEN:'auth/invalid-recaptcha-token',INVALID_RECAPTCHA_ACTION:'auth/invalid-recaptcha-action',MISSING_CLIENT_TYPE:'auth/missing-client-type',MISSING_RECAPTCHA_VERSION:'auth/missing-recaptcha-version',INVALID_RECAPTCHA_VERSION:'auth/invalid-recaptcha-version',INVALID_REQ_TYPE:'auth/invalid-req-type',INVALID_HOSTING_LINK_DOMAIN:'auth/invalid-hosting-link-domain'},T=new u.Logger('@firebase/auth');function w(e,...t){T.logLevel<=u.LogLevel.WARN&&T.warn(`Auth (${a.SDK_VERSION}): ${e}`,...t)}function E(e,...t){T.logLevel<=u.LogLevel.ERROR&&T.error(`Auth (${a.SDK_VERSION}): ${e}`,...t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function b(e,...t){throw O(e,...t)}function P(e,...t){return O(e,...t)}function A(e,t,n){const r={..._(),[t]:n};return new c.ErrorFactory('auth','Firebase',r).create(t,{appName:e.name})}function S(e){return A(e,"operation-not-supported-in-this-environment",'Operations that alter the current user are not supported in conjunction with FirebaseServerApp')}function k(e,t,n){if(!(t instanceof n))throw n.name!==t.constructor.name&&b(e,"argument-error"),A(e,"argument-error",`Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function O(e,...t){if('string'!=typeof e){const n=t[0],r=[...t.slice(1)];return r[0]&&(r[0].appName=e.name),e._errorFactory.create(n,...r)}return y.create(e,...t)}function R(e,t,...n){if(!e)throw O(t,...n)}function N(e){const t="INTERNAL ASSERTION FAILED: "+e;throw E(t),new Error(t)}function C(e,t){e||N(t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function D(){return'undefined'!=typeof self&&self.location?.href||''}function L(){return'http:'===M()||'https:'===M()}function M(){return'undefined'!=typeof self&&self.location?.protocol||null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function U(){if('undefined'==typeof navigator)return null;const e=navigator;return e.languages&&e.languages[0]||e.language||null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class j{constructor(e,t){this.shortDelay=e,this.longDelay=t,C(t>e,'Short delay should be less than long delay!'),this.isMobile=(0,c.isMobileCordova)()||(0,c.isReactNative)()}get(){return'undefined'!=typeof navigator&&navigator&&'onLine'in navigator&&'boolean'==typeof navigator.onLine&&(L()||(0,c.isBrowserExtension)()||'connection'in navigator)&&!navigator.onLine?Math.min(5e3,this.shortDelay):this.isMobile?this.longDelay:this.shortDelay}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function F(e,t){C(e.emulator,'Emulator should always be set here');const{url:n}=e.emulator;return t?`${n}${t.startsWith('/')?t.slice(1):t}`:n}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class V{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){return this.fetchImpl?this.fetchImpl:'undefined'!=typeof self&&'fetch'in self?self.fetch:'undefined'!=typeof globalThis&&globalThis.fetch?globalThis.fetch:'undefined'!=typeof fetch?fetch:void N('Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}static headers(){return this.headersImpl?this.headersImpl:'undefined'!=typeof self&&'Headers'in self?self.Headers:'undefined'!=typeof globalThis&&globalThis.Headers?globalThis.Headers:'undefined'!=typeof Headers?Headers:void N('Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}static response(){return this.responseImpl?this.responseImpl:'undefined'!=typeof self&&'Response'in self?self.Response:'undefined'!=typeof globalThis&&globalThis.Response?globalThis.Response:'undefined'!=typeof Response?Response:void N('Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const x={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"},H=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],q=new j(3e4,6e4);
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function W(e,t){return e.tenantId&&!t.tenantId?{...t,tenantId:e.tenantId}:t}async function z(e,t,n,r,i={}){return G(e,i,async()=>{let i={},s={};r&&("GET"===t?s=r:i={body:JSON.stringify(r)});const o=(0,c.querystring)({...s,key:e.config.apiKey}).slice(1),a=await e._getAdditionalHeaders();a["Content-Type"]='application/json',e.languageCode&&(a["X-Firebase-Locale"]=e.languageCode);const u={method:t,headers:a,...i};return(0,c.isCloudflareWorker)()||(u.referrerPolicy='strict-origin-when-cross-origin'),e.emulatorConfig&&(0,c.isCloudWorkstation)(e.emulatorConfig.host)&&(u.credentials='include'),V.fetch()(await $(e,e.config.apiHost,n,o),u)})}async function G(e,t,n){e._canInitEmulator=!1;const r={...x,...t};try{const t=new J(e),i=await Promise.race([n(),t.promise]);t.clearNetworkTimeout();const s=await i.json();if('needConfirmation'in s)throw Y(e,"account-exists-with-different-credential",s);if(i.ok&&!('errorMessage'in s))return s;{const t=i.ok?s.errorMessage:s.error.message,[n,o]=t.split(' : ');if("FEDERATED_USER_ID_ALREADY_LINKED"===n)throw Y(e,"credential-already-in-use",s);if("EMAIL_EXISTS"===n)throw Y(e,"email-already-in-use",s);if("USER_DISABLED"===n)throw Y(e,"user-disabled",s);const a=r[n]||n.toLowerCase().replace(/[_\s]+/g,'-');if(o)throw A(e,a,o);b(e,a)}}catch(t){if(t instanceof c.FirebaseError)throw t;b(e,"network-request-failed",{message:String(t)})}}async function K(e,t,n,r,i={}){const s=await z(e,t,n,r,i);return'mfaPendingCredential'in s&&b(e,"multi-factor-auth-required",{_serverResponse:s}),s}async function $(e,t,n,r){const i=`${t}${n}?${r}`,s=e,o=s.config.emulator?F(e.config,i):`${e.config.apiScheme}://${i}`;if(H.includes(n)&&(await s._persistenceManagerAvailable,"COOKIE"===s._getPersistenceType())){return s._getPersistence()._getFinalTarget(o).toString()}return o}function B(e){switch(e){case'ENFORCE':return"ENFORCE";case'AUDIT':return"AUDIT";case'OFF':return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class J{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((e,t)=>{this.timer=setTimeout(()=>t(P(this.auth,"network-request-failed")),q.get())})}}function Y(e,t,n){const r={appName:e.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=P(e,t,r);return i.customData._tokenResponse=n,i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function X(e){return void 0!==e&&void 0!==e.getResponse}function Q(e){return void 0!==e&&void 0!==e.enterprise}class Z{constructor(e){if(this.siteKey='',this.recaptchaEnforcementState=[],void 0===e.recaptchaKey)throw new Error('recaptchaKey undefined');this.siteKey=e.recaptchaKey.split('/')[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||0===this.recaptchaEnforcementState.length)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return B(t.enforcementState);return null}isProviderEnabled(e){return"ENFORCE"===this.getProviderEnforcementState(e)||"AUDIT"===this.getProviderEnforcementState(e)}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ee(e){return(await z(e,"GET","/v1/recaptchaParams")).recaptchaSiteKey||''}async function te(e,t){return z(e,"GET","/v2/recaptchaConfig",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ne(e,t){return z(e,"POST","/v1/accounts:delete",t)}async function re(e,t){return z(e,"POST","/v1/accounts:update",t)}async function ie(e,t){return z(e,"POST","/v1/accounts:lookup",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function se(e){if(e)try{const t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch(e){}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function oe(e,t=!1){return(0,c.getModularInstance)(e).getIdToken(t)}async function ae(e,t=!1){const n=(0,c.getModularInstance)(e),r=await n.getIdToken(t),i=ue(r);R(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const s='object'==typeof i.firebase?i.firebase:void 0,o=s?.sign_in_provider;return{claims:i,token:r,authTime:se(ce(i.auth_time)),issuedAtTime:se(ce(i.iat)),expirationTime:se(ce(i.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function ce(e){return 1e3*Number(e)}function ue(e){const[t,n,r]=e.split('.');if(void 0===t||void 0===n||void 0===r)return E('JWT malformed, contained fewer than 3 sections'),null;try{const e=(0,c.base64Decode)(n);return e?JSON.parse(e):(E('Failed to decode base64 JWT payload'),null)}catch(e){return E('Caught error parsing JWT payload as JSON',e?.toString()),null}}function de(e){const t=ue(e);return R(t,"internal-error"),R(void 0!==t.exp,"internal-error"),R(void 0!==t.iat,"internal-error"),Number(t.exp)-Number(t.iat)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function le(e,t,n=!1){if(n)return t;try{return await t}catch(t){throw he(t)&&e.auth.currentUser===e&&await e.auth.signOut(),t}}function he(e){return e instanceof c.FirebaseError&&("auth/user-disabled"===e.code||"auth/user-token-expired"===e.code)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class pe{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,null!==this.timerId&&clearTimeout(this.timerId))}getInterval(e){if(e){const e=this.errorBackoff;return this.errorBackoff=Math.min(2*this.errorBackoff,96e4),e}{this.errorBackoff=3e4;const e=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,e)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){return void("auth/network-request-failed"===e?.code&&this.schedule(!0))}this.schedule()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class fe{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=se(this.lastLoginAt),this.creationTime=se(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function me(e){const t=e.auth,n=await e.getIdToken(),r=await le(e,ie(t,{idToken:n}));R(r?.users.length,t,"internal-error");const i=r.users[0];e._notifyReloadListener(i);const s=i.providerUserInfo?.length?_e(i.providerUserInfo):[],o=Ie(e.providerData,s),a=e.isAnonymous,c=!(e.email&&i.passwordHash||o?.length),u=!!a&&c,d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new fe(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(e,d)}async function ge(e){const t=(0,c.getModularInstance)(e);await me(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function Ie(e,t){return[...e.filter(e=>!t.some(t=>t.providerId===e.providerId)),...t]}function _e(e){return e.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||'',displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ye(e,t){const n=await G(e,{},async()=>{const n=(0,c.querystring)({grant_type:'refresh_token',refresh_token:t}).slice(1),{tokenApiHost:r,apiKey:i}=e.config,s=await $(e,r,"/v1/token",`key=${i}`),o=await e._getAdditionalHeaders();o["Content-Type"]='application/x-www-form-urlencoded';const a={method:"POST",headers:o,body:n};return e.emulatorConfig&&(0,c.isCloudWorkstation)(e.emulatorConfig.host)&&(a.credentials='include'),V.fetch()(s,a)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function ve(e,t){return z(e,"POST","/v2/accounts:revokeToken",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Te{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){R(e.idToken,"internal-error"),R(void 0!==e.idToken,"internal-error"),R(void 0!==e.refreshToken,"internal-error");const t='expiresIn'in e&&void 0!==e.expiresIn?Number(e.expiresIn):de(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){R(0!==e.length,"internal-error");const t=de(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return t||!this.accessToken||this.isExpired?(R(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null):this.accessToken}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:r,expiresIn:i}=await ye(e,t);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+1e3*n}static fromJSON(e,t){const{refreshToken:n,accessToken:r,expirationTime:i}=t,s=new Te;return n&&(R('string'==typeof n,"internal-error",{appName:e}),s.refreshToken=n),r&&(R('string'==typeof r,"internal-error",{appName:e}),s.accessToken=r),i&&(R('number'==typeof i,"internal-error",{appName:e}),s.expirationTime=i),s}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Te,this.toJSON())}_performRefresh(){return N('not implemented')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function we(e,t){R('string'==typeof e||void 0===e,"internal-error",{appName:t})}class Ee{constructor({uid:e,auth:t,stsTokenManager:n,...r}){this.providerId="firebase",this.proactiveRefresh=new pe(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new fe(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await le(this,this.stsTokenManager.getToken(this.auth,e));return R(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return ae(this,e)}reload(){return ge(this)}_assign(e){this!==e&&(R(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(e=>({...e})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Ee({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){R(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await me(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if((0,a._isFirebaseServerApp)(this.auth.app))return Promise.reject(S(this.auth));const e=await this.getIdToken();return await le(this,ne(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||''}static _fromJSON(e,t){const n=t.displayName??void 0,r=t.email??void 0,i=t.phoneNumber??void 0,s=t.photoURL??void 0,o=t.tenantId??void 0,a=t._redirectEventId??void 0,c=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:d,emailVerified:l,isAnonymous:h,providerData:p,stsTokenManager:f}=t;R(d&&f,e,"internal-error");const m=Te.fromJSON(this.name,f);R('string'==typeof d,e,"internal-error"),we(n,e.name),we(r,e.name),R('boolean'==typeof l,e,"internal-error"),R('boolean'==typeof h,e,"internal-error"),we(i,e.name),we(s,e.name),we(o,e.name),we(a,e.name),we(c,e.name),we(u,e.name);const g=new Ee({uid:d,auth:e,email:r,emailVerified:l,displayName:n,isAnonymous:h,photoURL:s,phoneNumber:i,tenantId:o,stsTokenManager:m,createdAt:c,lastLoginAt:u});return p&&Array.isArray(p)&&(g.providerData=p.map(e=>({...e}))),a&&(g._redirectEventId=a),g}static async _fromIdTokenResponse(e,t,n=!1){const r=new Te;r.updateFromServerResponse(t);const i=new Ee({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:n});return await me(i),i}static async _fromGetAccountInfoResponse(e,t,n){const r=t.users[0];R(void 0!==r.localId,"internal-error");const i=void 0!==r.providerUserInfo?_e(r.providerUserInfo):[],s=!(r.email&&r.passwordHash||i?.length),o=new Te;o.updateFromIdToken(n);const a=new Ee({uid:r.localId,auth:e,stsTokenManager:o,isAnonymous:s}),c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new fe(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash||i?.length)};return Object.assign(a,c),a}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const be=new Map;function Pe(e){C(e instanceof Function,'Expected a class definition');let t=be.get(e);return t?(C(t instanceof e,'Instance stored in cache mismatched with class'),t):(t=new e,be.set(e,t),t)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ae{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return void 0===t?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Ae.type='NONE';const Se=Ae;
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ke(e,t,n){return`firebase:${e}:${t}:${n}`}class Oe{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;const{config:r,name:i}=this.auth;this.fullUserKey=ke(this.userKey,r.apiKey,i),this.fullPersistenceKey=ke("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t);try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if('string'==typeof e){const t=await ie(this.auth,{idToken:e}).catch(()=>{});return t?Ee._fromGetAccountInfoResponse(this.auth,t,e):null}return Ee._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();return await this.removeCurrentUser(),this.persistence=e,t?this.setCurrentUser(t):void 0}delete(){try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new Oe(Pe(Se),e,n);const r=ke(n,e.config.apiKey,e.name);let i=null,s=null;const o=new Set;for(const n of t){let t=null;try{t=await n._get(r)}catch{o.add(n);continue}try{if(t){let r;if('string'==typeof t){const n=await ie(e,{idToken:t}).catch(()=>{});if(!n)break;r=await Ee._fromGetAccountInfoResponse(e,n,t)}else r=Ee._fromJSON(e,t);i=r,s=n;break}}catch{}}const a=(await Promise.all(t.map(async e=>{try{if(await e._isAvailable())return e;e._lastProbeTimedOut&&o.add(e)}catch{return}}))).filter(e=>e);let c=a[0]||Pe(Se),u=null;s&&i&&(s!==c&&(u=i),c=s);const d=a.filter(e=>e._shouldAllowMigration);return c._shouldAllowMigration&&d.length?(c=d[0],u&&await c._set(r,u.toJSON()),await Promise.all(t.map(async e=>{if(e!==c&&!o.has(e))try{await e._remove(r)}catch{}})),new Oe(c,e,n)):new Oe(c,e,n)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Re(e){const t=e.toLowerCase();if(t.includes('opera/')||t.includes('opr/')||t.includes('opios/'))return"Opera";if(Le(t))return"IEMobile";if(t.includes('msie')||t.includes('trident/'))return"IE";if(t.includes('edge/'))return"Edge";if(Ne(t))return"Firefox";if(t.includes('silk/'))return"Silk";if(Ue(t))return"Blackberry";if(je(t))return"Webos";if(Ce(t))return"Safari";if((t.includes('chrome/')||De(t))&&!t.includes('edge/'))return"Chrome";if(Me(t))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=e.match(t);if(2===n?.length)return n[1]}return"Other"}function Ne(e=(0,c.getUA)()){return/firefox\//i.test(e)}function Ce(e=(0,c.getUA)()){const t=e.toLowerCase();return t.includes('safari/')&&!t.includes('chrome/')&&!t.includes('crios/')&&!t.includes('android')}function De(e=(0,c.getUA)()){return/crios\//i.test(e)}function Le(e=(0,c.getUA)()){return/iemobile/i.test(e)}function Me(e=(0,c.getUA)()){return/android/i.test(e)}function Ue(e=(0,c.getUA)()){return/blackberry/i.test(e)}function je(e=(0,c.getUA)()){return/webos/i.test(e)}function Fe(e=(0,c.getUA)()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function Ve(e=(0,c.getUA)()){return/(iPad|iPhone|iPod).*OS 7_\d/i.test(e)||/(iPad|iPhone|iPod).*OS 8_\d/i.test(e)}function xe(e=(0,c.getUA)()){return Fe(e)&&!!window.navigator?.standalone}function He(e=(0,c.getUA)()){return Fe(e)||Me(e)||je(e)||Ue(e)||/windows phone/i.test(e)||Le(e)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function qe(e,t=[]){let n;switch(e){case"Browser":n=Re((0,c.getUA)());break;case"Worker":n=`${Re((0,c.getUA)())}-${e}`;break;default:n=e}const r=t.length?t.join(','):'FirebaseCore-web';return`${n}/JsCore/${a.SDK_VERSION}/${r}`}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class We{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=t=>new Promise((n,r)=>{try{n(e(t))}catch(e){r(e)}});n.onAbort=t,this.queue.push(n);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(e){t.reverse();for(const e of t)try{e()}catch(e){}throw this.auth._errorFactory.create("login-blocked",{originalMessage:e?.message})}}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ze(e,t={}){return z(e,"GET","/v2/passwordPolicy",W(e,t))}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ge{constructor(e){const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??6,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),void 0!==t.containsLowercaseCharacter&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),void 0!==t.containsUppercaseCharacter&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),void 0!==t.containsNumericCharacter&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),void 0!==t.containsNonAlphanumericCharacter&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,'ENFORCEMENT_STATE_UNSPECIFIED'===this.enforcementState&&(this.enforcementState='OFF'),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join('')??'',this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){let n;this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);for(let r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,n>='a'&&n<='z',n>='A'&&n<='Z',n>='0'&&n<='9',this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ke{constructor(e,t,n,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Be(this),this.idTokenSubscription=new Be(this),this.beforeStateQueue=new We(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=y,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(e=>this._resolvePersistenceManagerAvailable=e)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Pe(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Oe.create(this,e)}catch(e){w(`Failed to initialize persistence: ${e}`),this.persistenceManager=await Oe.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch(e){}try{await this.initializeCurrentUser(t)}catch(e){w(`Failed to initialize current user: ${e}`)}this.lastNotifiedUid=this.currentUser?.uid||null,this._deleted||(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();return this.currentUser||e?this.currentUser&&e&&this.currentUser.uid===e.uid?(this._currentUser._assign(e),void await this.currentUser.getIdToken()):void await this._updateCurrentUser(e,!0):void 0}async initializeCurrentUserFromIdToken(e){try{const t=await ie(this,{idToken:e}),n=await Ee._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(e){console.warn('FirebaseServerApp could not login user with provided authIdToken: ',e),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if((0,a._isFirebaseServerApp)(this.app)){const e=this.app.settings.authIdToken;return e?new Promise(t=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(e).then(t,t))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let n=t,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const t=this.redirectUser?._redirectEventId,i=n?._redirectEventId,s=await this.tryRedirectSignIn(e);t&&t!==i||!s?.user||(n=s.user,r=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(n)}catch(e){n=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(e))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return R(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch(e){await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await me(e)}catch(e){if(he(e))return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=U()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if((0,a._isFirebaseServerApp)(this.app))return Promise.reject(S(this));const t=e?(0,c.getModularInstance)(e):null;return t&&R(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&R(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return(0,a._isFirebaseServerApp)(this.app)?Promise.reject(S(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return(0,a._isFirebaseServerApp)(this.app)?Promise.reject(S(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Pe(e))})}_getRecaptchaConfig(){return null==this.tenantId?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return null===this.tenantId?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await ze(this),t=new Ge(e);null===this.tenantId?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new c.ErrorFactory('auth','Firebase',e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t={providerId:'apple.com',tokenType:"ACCESS_TOKEN",token:e,idToken:await this.currentUser.getIdToken()};null!=this.tenantId&&(t.tenantId=this.tenantId),await ve(this,t)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return null===e?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Pe(e)||this._popupRedirectResolver;R(t,this,"argument-error"),this.redirectPersistenceManager=await Oe.create(this,[Pe(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,r){if(this._deleted)return()=>{};const i='function'==typeof t?t:t.next.bind(t);let s=!1;const o=this._isInitialized?Promise.resolve():this._initializationPromise;if(R(o,this,"internal-error"),o.then(()=>{s||i(this.currentUser)}).catch(e=>{if(!s)if('function'!=typeof t&&t.error)t.error(e);else{if(!n)throw e;n(e)}}),'function'==typeof t){const i=e.addObserver(t,n,r);return()=>{s=!0,i()}}{const n=e.addObserver(t);return()=>{s=!0,n()}}}async directlySetCurrentUser(e){if(this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,this.persistenceManager)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(e){const t=A(this,"internal-error",`An internal AuthError has occurred: ${e?.message||String(e)}`);throw t.customData={originalError:e},t}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return R(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){e&&!this.frameworks.includes(e)&&(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=qe(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await(this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if((0,a._isFirebaseServerApp)(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await(this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken());return e?.error&&w(`Error while retrieving App Check token: ${e.error}`),e?.token}}function $e(e){return(0,c.getModularInstance)(e)}class Be{constructor(e){this.auth=e,this.observer=null,this.addObserver=(0,c.createSubscribe)(e=>this.observer=e)}get next(){return R(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let Je={async loadJS(){throw new Error('Unable to load external scripts')},recaptchaV2Script:'',recaptchaEnterpriseScript:'',gapiScript:''};function Ye(e){return Je.loadJS(e)}function Xe(e){return`__${e}${Math.floor(1e6*Math.random())}`}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Qe=1e12;class Ze{constructor(e){this.auth=e,this.counter=Qe,this._widgets=new Map}render(e,t){const n=this.counter;return this._widgets.set(n,new nt(e,this.auth.name,t||{})),this.counter++,n}reset(e){const t=e||Qe;this._widgets.get(t)?.delete(),this._widgets.delete(t)}getResponse(e){const t=e||Qe;return this._widgets.get(t)?.getResponse()||''}async execute(e){const t=e||Qe;return this._widgets.get(t)?.execute(),''}}class et{constructor(){this.enterprise=new tt}ready(e){e()}execute(e,t){return Promise.resolve('token')}render(e,t){return''}}class tt{ready(e){e()}execute(e,t){return Promise.resolve('token')}render(e,t){return''}}class nt{constructor(e,t,n){this.params=n,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};const r='string'==typeof e?document.getElementById(e):e;R(r,"argument-error",{appName:t}),this.container=r,this.isVisible='invisible'!==this.params.size,this.isVisible?this.execute():this.container.addEventListener('click',this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener('click',this.clickHandler)}execute(){this.checkIfDeleted(),this.timerId||(this.timerId=window.setTimeout(()=>{this.responseToken=rt(50);const{callback:e,'expired-callback':t}=this.params;if(e)try{e(this.responseToken)}catch(e){}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,t)try{t()}catch(e){}this.isVisible&&this.execute()},6e4)},500))}checkIfDeleted(){if(this.deleted)throw new Error('reCAPTCHA mock was already deleted!')}}function rt(e){const t=[],n='1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';for(let r=0;r<e;r++)t.push(n.charAt(Math.floor(62*Math.random())));return t.join('')}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const it='NO_RECAPTCHA',st='onFirebaseAuthREInstanceReady';class ot{constructor(e){this.type="recaptcha-enterprise",this.auth=$e(e)}async verify(e="verify",t=!1){async function n(e){if(!t){if(null==e.tenantId&&null!=e._agentRecaptchaConfig)return e._agentRecaptchaConfig.siteKey;if(null!=e.tenantId&&void 0!==e._tenantRecaptchaConfigs[e.tenantId])return e._tenantRecaptchaConfigs[e.tenantId].siteKey}return new Promise(async(t,n)=>{te(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(r=>{if(void 0!==r.recaptchaKey){const n=new Z(r);return null==e.tenantId?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,t(n.siteKey)}n(new Error('recaptcha Enterprise site key undefined'))}).catch(e=>{n(e)})})}function r(t,n,r){const i=window.grecaptcha;Q(i)?i.enterprise.ready(()=>{i.enterprise.execute(t,{action:e}).then(e=>{n(e)}).catch(()=>{n(it)})}):r(Error('No reCAPTCHA enterprise script loaded.'))}if(this.auth.settings.appVerificationDisabledForTesting){return(new et).execute('siteKey',{action:'verify'})}return new Promise((e,i)=>{n(this.auth).then(async n=>{if(!t&&Q(window.grecaptcha)&&ot.scriptInjectionDeferred)await ot.scriptInjectionDeferred.promise,r(n,e,i);else{if('undefined'==typeof window)return void i(new Error('RecaptchaVerifier is only supported in browser'));let t=Je.recaptchaEnterpriseScript;0!==t.length&&(t+=n+`&onload=${st}`),ot.scriptInjectionDeferred=new c.Deferred,window[st]=()=>{ot.scriptInjectionDeferred?.resolve()},Ye(t).then(()=>ot.scriptInjectionDeferred?.promise).then(()=>{r(n,e,i)}).catch(e=>{i(e)})}}).catch(e=>{i(e)})})}}async function at(e,t,n,r=!1,i=!1){const s=new ot(e);let o;if(i)o=it;else try{o=await s.verify(n)}catch(e){o=await s.verify(n,!0)}const a={...t};if("mfaSmsEnrollment"===n||"mfaSmsSignIn"===n){if('phoneEnrollmentInfo'in a){const e=a.phoneEnrollmentInfo.phoneNumber,t=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:e,recaptchaToken:t,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if('phoneSignInInfo'in a){const e=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:e,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function ct(e,t,n,r,i){if("EMAIL_PASSWORD_PROVIDER"===i){if(e._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await at(e,t,n,"getOobCode"===n);return r(e,i)}return r(e,t).catch(async i=>{if("auth/missing-recaptcha-token"===i.code){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const i=await at(e,t,n,"getOobCode"===n);return r(e,i)}return Promise.reject(i)})}if("PHONE_PROVIDER"===i){if(e._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){const i=await at(e,t,n);return r(e,i).catch(async i=>{if("AUDIT"===e._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")&&("auth/missing-recaptcha-token"===i.code||"auth/invalid-app-credential"===i.code)){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`);const i=await at(e,t,n,!1,!0);return r(e,i)}return Promise.reject(i)})}{const i=await at(e,t,n,!1,!0);return r(e,i)}}return Promise.reject(i+' provider is not supported.')}async function ut(e){const t=$e(e),n=await te(t,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Z(n);if(null==t.tenantId?t._agentRecaptchaConfig=r:t._tenantRecaptchaConfigs[t.tenantId]=r,r.isAnyProviderEnabled()){new ot(t).verify().catch(()=>{})}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function dt(e,t){const n=(0,a._getProvider)(e,'auth');if(n.isInitialized()){const e=n.getImmediate(),r=n.getOptions();if((0,c.deepEqual)(r,t??{}))return e;b(e,"already-initialized")}return n.initialize({options:t})}function lt(e,t){const n=t?.persistence||[],r=(Array.isArray(n)?n:[n]).map(Pe);t?.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(r,t?.popupRedirectResolver)}function ht(e,t,n){const r=$e(e);R(/^https?:\/\//.test(t),r,"invalid-emulator-scheme");const i=!!n?.disableWarnings,s=pt(t),{host:o,port:a}=ft(t),u=null===a?'':`:${a}`,d={url:`${s}//${o}${u}/`},l=Object.freeze({host:o,port:a,protocol:s.replace(':',''),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator)return R(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),void R((0,c.deepEqual)(d,r.config.emulator)&&(0,c.deepEqual)(l,r.emulatorConfig),r,"emulator-config-failed");r.config.emulator=d,r.emulatorConfig=l,r.settings.appVerificationDisabledForTesting=!0,(0,c.isCloudWorkstation)(o)?(0,c.pingServer)(`${s}//${o}${u}`):i||gt()}function pt(e){const t=e.indexOf(':');return t<0?'':e.substr(0,t+1)}function ft(e){const t=pt(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:'',port:null};const r=n[2].split('@').pop()||'',i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const e=i[1];return{host:e,port:mt(r.substr(e.length+1))}}{const[e,t]=r.split(':');return{host:e,port:mt(t)}}}function mt(e){if(!e)return null;const t=Number(e);return isNaN(t)?null:t}function gt(){function e(){const e=document.createElement('p'),t=e.style;e.innerText='Running in emulator mode. Do not use with production credentials.',t.position='fixed',t.width='100%',t.backgroundColor='#ffffff',t.border='.1em solid #000000',t.color='#b50000',t.bottom='0px',t.left='0px',t.margin='0px',t.zIndex='10000',t.textAlign='center',e.classList.add('firebase-emulator-warning'),document.body.appendChild(e)}'undefined'!=typeof console&&'function'==typeof console.info&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),'undefined'!=typeof window&&'undefined'!=typeof document&&('loading'===document.readyState?window.addEventListener('DOMContentLoaded',e):e())}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */ot.scriptInjectionDeferred=null;class It{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return N('not implemented')}_getIdTokenResponse(e){return N('not implemented')}_linkToIdToken(e,t){return N('not implemented')}_getReauthenticationResolver(e){return N('not implemented')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function _t(e,t){return z(e,"POST","/v1/accounts:resetPassword",W(e,t))}async function yt(e,t){return z(e,"POST","/v1/accounts:update",t)}async function vt(e,t){return z(e,"POST","/v1/accounts:signUp",t)}async function Tt(e,t){return z(e,"POST","/v1/accounts:update",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function wt(e,t){return K(e,"POST","/v1/accounts:signInWithPassword",W(e,t))}async function Et(e,t){return z(e,"POST","/v1/accounts:sendOobCode",W(e,t))}async function bt(e,t){return Et(e,t)}async function Pt(e,t){return Et(e,t)}async function At(e,t){return Et(e,t)}async function St(e,t){return Et(e,t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function kt(e,t){return K(e,"POST","/v1/accounts:signInWithEmailLink",W(e,t))}async function Ot(e,t){return K(e,"POST","/v1/accounts:signInWithEmailLink",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Rt extends It{constructor(e,t,n,r=null){super("password",n),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new Rt(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new Rt(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e;if(t?.email&&t?.password){if("password"===t.signInMethod)return this._fromEmailAndPassword(t.email,t.password);if("emailLink"===t.signInMethod)return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":return ct(e,{returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"},"signInWithPassword",wt,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return kt(e,{email:this._email,oobCode:this._password});default:b(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":return ct(e,{idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",vt,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Ot(e,{idToken:t,email:this._email,oobCode:this._password});default:b(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Nt(e,t){return K(e,"POST","/v1/accounts:signInWithIdp",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ct extends It{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Ct(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):b("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e,{providerId:n,signInMethod:r,...i}=t;if(!n||!r)return null;const s=new Ct(n,r);return s.idToken=i.idToken||void 0,s.accessToken=i.accessToken||void 0,s.secret=i.secret,s.nonce=i.nonce,s.pendingToken=i.pendingToken||null,s}_getIdTokenResponse(e){return Nt(e,this.buildRequest())}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Nt(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Nt(e,t)}buildRequest(){const e={requestUri:"http://localhost",returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=(0,c.querystring)(t)}return e}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Dt(e,t){return z(e,"POST","/v1/accounts:sendVerificationCode",W(e,t))}async function Lt(e,t){return K(e,"POST","/v1/accounts:signInWithPhoneNumber",W(e,t))}async function Mt(e,t){const n=await K(e,"POST","/v1/accounts:signInWithPhoneNumber",W(e,t));if(n.temporaryProof)throw Y(e,"account-exists-with-different-credential",n);return n}const Ut={USER_NOT_FOUND:"user-not-found"};async function jt(e,t){return K(e,"POST","/v1/accounts:signInWithPhoneNumber",W(e,{...t,operation:'REAUTH'}),Ut)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ft extends It{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new Ft({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new Ft({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Lt(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Mt(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return jt(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:r}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){'string'==typeof e&&(e=JSON.parse(e));const{verificationId:t,verificationCode:n,phoneNumber:r,temporaryProof:i}=e;return n||t||r||i?new Ft({verificationId:t,verificationCode:n,phoneNumber:r,temporaryProof:i}):null}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Vt(e){switch(e){case'recoverEmail':return"RECOVER_EMAIL";case'resetPassword':return"PASSWORD_RESET";case'signIn':return"EMAIL_SIGNIN";case'verifyEmail':return"VERIFY_EMAIL";case'verifyAndChangeEmail':return"VERIFY_AND_CHANGE_EMAIL";case'revertSecondFactorAddition':return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function xt(e){const t=(0,c.querystringDecode)((0,c.extractQuerystring)(e)).link,n=t?(0,c.querystringDecode)((0,c.extractQuerystring)(t)).deep_link_id:null,r=(0,c.querystringDecode)((0,c.extractQuerystring)(e)).deep_link_id;return(r?(0,c.querystringDecode)((0,c.extractQuerystring)(r)).link:null)||r||n||t||e}class Ht{constructor(e){const t=(0,c.querystringDecode)((0,c.extractQuerystring)(e)),n=t.apiKey??null,r=t.oobCode??null,i=Vt(t.mode??null);R(n&&r&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=r,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=xt(e);try{return new Ht(t)}catch{return null}}}function qt(e){return Ht.parseLink(e)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Wt{constructor(){this.providerId=Wt.PROVIDER_ID}static credential(e,t){return Rt._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const n=Ht.parseLink(t);return R(n,"argument-error"),Rt._fromEmailAndCode(e,n.code,n.tenantId)}}Wt.PROVIDER_ID="password",Wt.EMAIL_PASSWORD_SIGN_IN_METHOD="password",Wt.EMAIL_LINK_SIGN_IN_METHOD="emailLink";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class zt{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Gt extends zt{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class Kt extends Gt{static credentialFromJSON(e){const t='string'==typeof e?JSON.parse(e):e;return R('providerId'in t&&'signInMethod'in t,"argument-error"),Ct._fromParams(t)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return R(e.idToken||e.accessToken,"argument-error"),Ct._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(e){return Kt.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return Kt.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n,oauthTokenSecret:r,pendingToken:i,nonce:s,providerId:o}=e;if(!(n||r||t||i))return null;if(!o)return null;try{return new Kt(o)._credential({idToken:t,accessToken:n,nonce:s,pendingToken:i})}catch(e){return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class $t extends Gt{constructor(){super("facebook.com")}static credential(e){return Ct._fromParams({providerId:$t.PROVIDER_ID,signInMethod:$t.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $t.credentialFromTaggedObject(e)}static credentialFromError(e){return $t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!('oauthAccessToken'in e))return null;if(!e.oauthAccessToken)return null;try{return $t.credential(e.oauthAccessToken)}catch{return null}}}$t.FACEBOOK_SIGN_IN_METHOD="facebook.com",$t.PROVIDER_ID="facebook.com";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Bt extends Gt{constructor(){super("google.com"),this.addScope('profile')}static credential(e,t){return Ct._fromParams({providerId:Bt.PROVIDER_ID,signInMethod:Bt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Bt.credentialFromTaggedObject(e)}static credentialFromError(e){return Bt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return Bt.credential(t,n)}catch{return null}}}Bt.GOOGLE_SIGN_IN_METHOD="google.com",Bt.PROVIDER_ID="google.com";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Jt extends Gt{constructor(){super("github.com")}static credential(e){return Ct._fromParams({providerId:Jt.PROVIDER_ID,signInMethod:Jt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Jt.credentialFromTaggedObject(e)}static credentialFromError(e){return Jt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!('oauthAccessToken'in e))return null;if(!e.oauthAccessToken)return null;try{return Jt.credential(e.oauthAccessToken)}catch{return null}}}Jt.GITHUB_SIGN_IN_METHOD="github.com",Jt.PROVIDER_ID="github.com";class Yt extends It{constructor(e,t){super(e,e),this.pendingToken=t}_getIdTokenResponse(e){return Nt(e,this.buildRequest())}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Nt(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Nt(e,t)}toJSON(){return{signInMethod:this.signInMethod,providerId:this.providerId,pendingToken:this.pendingToken}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e,{providerId:n,signInMethod:r,pendingToken:i}=t;return n&&r&&i&&n===r?new Yt(n,i):null}static _create(e,t){return new Yt(e,t)}buildRequest(){return{requestUri:"http://localhost",returnSecureToken:!0,pendingToken:this.pendingToken}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Xt extends zt{constructor(e){R(e.startsWith("saml."),"argument-error"),super(e)}static credentialFromResult(e){return Xt.samlCredentialFromTaggedObject(e)}static credentialFromError(e){return Xt.samlCredentialFromTaggedObject(e.customData||{})}static credentialFromJSON(e){const t=Yt.fromJSON(e);return R(t,"argument-error"),t}static samlCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{pendingToken:t,providerId:n}=e;if(!t||!n)return null;try{return Yt._create(n,t)}catch(e){return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Qt extends Gt{constructor(){super("twitter.com")}static credential(e,t){return Ct._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return Qt.credential(t,n)}catch{return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
async function Zt(e,t){return K(e,"POST","/v1/accounts:signUp",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */Qt.TWITTER_SIGN_IN_METHOD="twitter.com",Qt.PROVIDER_ID="twitter.com";class en{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,r=!1){const i=await Ee._fromIdTokenResponse(e,n,r),s=tn(n);return new en({user:i,providerId:s,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const r=tn(n);return new en({user:e,providerId:r,_tokenResponse:n,operationType:t})}}function tn(e){return e.providerId?e.providerId:'phoneNumber'in e?"phone":null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function nn(e){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const t=$e(e);if(await t._initializationPromise,t.currentUser?.isAnonymous)return new en({user:t.currentUser,providerId:null,operationType:"signIn"});const n=await Zt(t,{returnSecureToken:!0}),r=await en._fromIdTokenResponse(t,"signIn",n,!0);return await t._updateCurrentUser(r.user),r}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class rn extends c.FirebaseError{constructor(e,t,n,r){super(t.code,t.message),this.operationType=n,this.user=r,Object.setPrototypeOf(this,rn.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,r){return new rn(e,t,n,r)}}function sn(e,t,n,r){return("reauthenticate"===t?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch(n=>{if("auth/multi-factor-auth-required"===n.code)throw rn._fromErrorAndOperation(e,n,t,r);throw n})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function on(e){return new Set(e.map(({providerId:e})=>e).filter(e=>!!e))}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function an(e,t){const n=(0,c.getModularInstance)(e);await un(!0,n,t);const{providerUserInfo:r}=await re(n.auth,{idToken:await n.getIdToken(),deleteProvider:[t]}),i=on(r||[]);return n.providerData=n.providerData.filter(e=>i.has(e.providerId)),i.has("phone")||(n.phoneNumber=null),await n.auth._persistUserIfCurrent(n),n}async function cn(e,t,n=!1){const r=await le(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return en._forOperation(e,"link",r)}async function un(e,t,n){await me(t);const r=!1===e?"provider-already-linked":"no-such-provider";R(on(t.providerData).has(n)===e,t.auth,r)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function dn(e,t,n=!1){const{auth:r}=e;if((0,a._isFirebaseServerApp)(r.app))return Promise.reject(S(r));const i="reauthenticate";try{const s=await le(e,sn(r,i,t,e),n);R(s.idToken,r,"internal-error");const o=ue(s.idToken);R(o,r,"internal-error");const{sub:a}=o;return R(e.uid===a,r,"user-mismatch"),en._forOperation(e,i,s)}catch(e){throw"auth/user-not-found"===e?.code&&b(r,"user-mismatch"),e}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ln(e,t,n=!1){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r="signIn",i=await sn(e,r,t),s=await en._fromIdTokenResponse(e,r,i);return n||await e._updateCurrentUser(s.user),s}async function hn(e,t){return ln($e(e),t)}async function pn(e,t){const n=(0,c.getModularInstance)(e);return await un(!1,n,t.providerId),cn(n,t)}async function fn(e,t){return dn((0,c.getModularInstance)(e),t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function mn(e,t){return K(e,"POST","/v1/accounts:signInWithCustomToken",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function gn(e,t){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const n=$e(e),r=await mn(n,{token:t,returnSecureToken:!0}),i=await en._fromIdTokenResponse(n,"signIn",r);return await n._updateCurrentUser(i.user),i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class In{constructor(e,t){this.factorId=e,this.uid=t.mfaEnrollmentId,this.enrollmentTime=new Date(t.enrolledAt).toUTCString(),this.displayName=t.displayName}static _fromServerResponse(e,t){return'phoneInfo'in t?_n._fromServerResponse(e,t):'totpInfo'in t?yn._fromServerResponse(e,t):b(e,"internal-error")}}class _n extends In{constructor(e){super("phone",e),this.phoneNumber=e.phoneInfo}static _fromServerResponse(e,t){return new _n(t)}}class yn extends In{constructor(e){super("totp",e)}static _fromServerResponse(e,t){return new yn(t)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function vn(e,t,n){R(n.url?.length>0,e,"invalid-continue-uri"),R(void 0===n.dynamicLinkDomain||n.dynamicLinkDomain.length>0,e,"invalid-dynamic-link-domain"),R(void 0===n.linkDomain||n.linkDomain.length>0,e,"invalid-hosting-link-domain"),t.continueUrl=n.url,t.dynamicLinkDomain=n.dynamicLinkDomain,t.linkDomain=n.linkDomain,t.canHandleCodeInApp=n.handleCodeInApp,n.iOS&&(R(n.iOS.bundleId.length>0,e,"missing-ios-bundle-id"),t.iOSBundleId=n.iOS.bundleId),n.android&&(R(n.android.packageName.length>0,e,"missing-android-pkg-name"),t.androidInstallApp=n.android.installApp,t.androidMinimumVersionCode=n.android.minimumVersion,t.androidPackageName=n.android.packageName)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Tn(e){const t=$e(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function wn(e,t,n){const r=$e(e),i={requestType:"PASSWORD_RESET",email:t,clientType:"CLIENT_TYPE_WEB"};n&&vn(r,i,n),await ct(r,i,"getOobCode",Pt,"EMAIL_PASSWORD_PROVIDER")}async function En(e,t,n){await _t((0,c.getModularInstance)(e),{oobCode:t,newPassword:n}).catch(async t=>{throw"auth/password-does-not-meet-requirements"===t.code&&Tn(e),t})}async function bn(e,t){await Tt((0,c.getModularInstance)(e),{oobCode:t})}async function Pn(e,t){const n=(0,c.getModularInstance)(e),r=await _t(n,{oobCode:t}),i=r.requestType;switch(R(i,n,"internal-error"),i){case"EMAIL_SIGNIN":break;case"VERIFY_AND_CHANGE_EMAIL":R(r.newEmail,n,"internal-error");break;case"REVERT_SECOND_FACTOR_ADDITION":R(r.mfaInfo,n,"internal-error");default:R(r.email,n,"internal-error")}let s=null;return r.mfaInfo&&(s=In._fromServerResponse($e(n),r.mfaInfo)),{data:{email:("VERIFY_AND_CHANGE_EMAIL"===r.requestType?r.newEmail:r.email)||null,previousEmail:("VERIFY_AND_CHANGE_EMAIL"===r.requestType?r.email:r.newEmail)||null,multiFactorInfo:s},operation:i}}async function An(e,t){const{data:n}=await Pn((0,c.getModularInstance)(e),t);return n.email}async function Sn(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=$e(e),i=ct(r,{returnSecureToken:!0,email:t,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Zt,"EMAIL_PASSWORD_PROVIDER"),s=await i.catch(t=>{throw"auth/password-does-not-meet-requirements"===t.code&&Tn(e),t}),o=await en._fromIdTokenResponse(r,"signIn",s);return await r._updateCurrentUser(o.user),o}function kn(e,t,n){return(0,a._isFirebaseServerApp)(e.app)?Promise.reject(S(e)):hn((0,c.getModularInstance)(e),Wt.credential(t,n)).catch(async t=>{throw"auth/password-does-not-meet-requirements"===t.code&&Tn(e),t})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function On(e,t,n){const r=$e(e),i={requestType:"EMAIL_SIGNIN",email:t,clientType:"CLIENT_TYPE_WEB"};!(function(e,t){R(t.handleCodeInApp,r,"argument-error"),t&&vn(r,e,t)})(i,n),await ct(r,i,"getOobCode",At,"EMAIL_PASSWORD_PROVIDER")}function Rn(e,t){const n=Ht.parseLink(t);return"EMAIL_SIGNIN"===n?.operation}async function Nn(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=(0,c.getModularInstance)(e),i=Wt.credentialWithLink(t,n||D());return R(i._tenantId===(r.tenantId||null),r,"tenant-id-mismatch"),hn(r,i)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Cn(e,t){return z(e,"POST","/v1/accounts:createAuthUri",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Dn(e,t){const n={identifier:t,continueUri:L()?D():'http://localhost'},{signinMethods:r}=await Cn((0,c.getModularInstance)(e),n);return r||[]}async function Ln(e,t){const n=(0,c.getModularInstance)(e),r={requestType:"VERIFY_EMAIL",idToken:await e.getIdToken()};t&&vn(n.auth,r,t);const{email:i}=await bt(n.auth,r);i!==e.email&&await e.reload()}async function Mn(e,t,n){const r=(0,c.getModularInstance)(e),i={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:await e.getIdToken(),newEmail:t};n&&vn(r.auth,i,n);const{email:s}=await St(r.auth,i);s!==e.email&&await e.reload()}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Un(e,t){return z(e,"POST","/v1/accounts:update",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function jn(e,t){const{displayName:n,photoURL:r}=t;if(void 0===n&&void 0===r)return;const i=(0,c.getModularInstance)(e),s={idToken:await i.getIdToken(),displayName:n,photoUrl:r,returnSecureToken:!0},o=await le(i,Un(i.auth,s));i.displayName=o.displayName||null,i.photoURL=o.photoUrl||null;const a=i.providerData.find(({providerId:e})=>"password"===e);a&&(a.displayName=i.displayName,a.photoURL=i.photoURL),await i._updateTokensIfNecessary(o)}function Fn(e,t){const n=(0,c.getModularInstance)(e);return(0,a._isFirebaseServerApp)(n.auth.app)?Promise.reject(S(n.auth)):xn(n,t,null)}function Vn(e,t){return xn((0,c.getModularInstance)(e),null,t)}async function xn(e,t,n){const{auth:r}=e,i={idToken:await e.getIdToken(),returnSecureToken:!0};t&&(i.email=t),n&&(i.password=n);const s=await le(e,yt(r,i));await e._updateTokensIfNecessary(s,!0)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Hn(e){if(!e)return null;const{providerId:t}=e,n=e.rawUserInfo?JSON.parse(e.rawUserInfo):{},r=e.isNewUser||"identitytoolkit#SignupNewUserResponse"===e.kind;if(!t&&e?.idToken){const t=ue(e.idToken)?.firebase?.sign_in_provider;if(t){return new qn(r,"anonymous"!==t&&"custom"!==t?t:null)}}if(!t)return null;switch(t){case"facebook.com":return new zn(r,n);case"github.com":return new Gn(r,n);case"google.com":return new Kn(r,n);case"twitter.com":return new $n(r,n,e.screenName||null);case"custom":case"anonymous":return new qn(r,null);default:return new qn(r,t,n)}}class qn{constructor(e,t,n={}){this.isNewUser=e,this.providerId=t,this.profile=n}}class Wn extends qn{constructor(e,t,n,r){super(e,t,n),this.username=r}}class zn extends qn{constructor(e,t){super(e,"facebook.com",t)}}class Gn extends Wn{constructor(e,t){super(e,"github.com",t,'string'==typeof t?.login?t?.login:null)}}class Kn extends qn{constructor(e,t){super(e,"google.com",t)}}class $n extends Wn{constructor(e,t,n){super(e,"twitter.com",t,n)}}function Bn(e){const{user:t,_tokenResponse:n}=e;return t.isAnonymous&&!n?{providerId:null,isNewUser:!1,profile:null}:Hn(n)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Jn(e,t){return(0,c.getModularInstance)(e).setPersistence(t)}function Yn(e){return ut(e)}async function Xn(e,t){return $e(e).validatePassword(t)}function Qn(e,t,n,r){return(0,c.getModularInstance)(e).onIdTokenChanged(t,n,r)}function Zn(e,t,n){return(0,c.getModularInstance)(e).beforeAuthStateChanged(t,n)}function er(e,t,n,r){return(0,c.getModularInstance)(e).onAuthStateChanged(t,n,r)}function tr(e){(0,c.getModularInstance)(e).useDeviceLanguage()}function nr(e,t){return(0,c.getModularInstance)(e).updateCurrentUser(t)}function rr(e){return(0,c.getModularInstance)(e).signOut()}function ir(e,t){return $e(e).revokeAccessToken(t)}async function sr(e){return(0,c.getModularInstance)(e).delete()}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class or{constructor(e,t,n){this.type=e,this.credential=t,this.user=n}static _fromIdtoken(e,t){return new or("enroll",e,t)}static _fromMfaPendingCredential(e){return new or("signin",e)}toJSON(){const e="enroll"===this.type?'idToken':'pendingCredential';return{multiFactorSession:{[e]:this.credential}}}static fromJSON(e){if(e?.multiFactorSession){if(e.multiFactorSession?.pendingCredential)return or._fromMfaPendingCredential(e.multiFactorSession.pendingCredential);if(e.multiFactorSession?.idToken)return or._fromIdtoken(e.multiFactorSession.idToken)}return null}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ar{constructor(e,t,n){this.session=e,this.hints=t,this.signInResolver=n}static _fromError(e,t){const n=$e(e),r=t.customData._serverResponse,i=(r.mfaInfo||[]).map(e=>In._fromServerResponse(n,e));R(r.mfaPendingCredential,n,"internal-error");const s=or._fromMfaPendingCredential(r.mfaPendingCredential);return new ar(s,i,async e=>{const i=await e._process(n,s);delete r.mfaInfo,delete r.mfaPendingCredential;const o={...r,idToken:i.idToken,refreshToken:i.refreshToken};switch(t.operationType){case"signIn":const e=await en._fromIdTokenResponse(n,t.operationType,o);return await n._updateCurrentUser(e.user),e;case"reauthenticate":return R(t.user,n,"internal-error"),en._forOperation(t.user,t.operationType,o);default:b(n,"internal-error")}})}async resolveSignIn(e){const t=e;return this.signInResolver(t)}}function cr(e,t){const n=(0,c.getModularInstance)(e),r=t;return R(t.customData.operationType,n,"argument-error"),R(r.customData._serverResponse?.mfaPendingCredential,n,"argument-error"),ar._fromError(n,r)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ur(e,t){return z(e,"POST","/v2/accounts/mfaEnrollment:start",W(e,t))}function dr(e,t){return z(e,"POST","/v2/accounts/mfaEnrollment:finalize",W(e,t))}function lr(e,t){return z(e,"POST","/v2/accounts/mfaEnrollment:finalize",W(e,t))}class hr{constructor(e){this.user=e,this.enrolledFactors=[],e._onReload(t=>{t.mfaInfo&&(this.enrolledFactors=t.mfaInfo.map(t=>In._fromServerResponse(e.auth,t)))})}static _fromUser(e){return new hr(e)}async getSession(){return or._fromIdtoken(await this.user.getIdToken(),this.user)}async enroll(e,t){const n=e,r=await this.getSession(),i=await le(this.user,n._process(this.user.auth,r,t));return await this.user._updateTokensIfNecessary(i),this.user.reload()}async unenroll(e){const t='string'==typeof e?e:e.uid,n=await this.user.getIdToken();try{const e=await le(this.user,(r=this.user.auth,i={idToken:n,mfaEnrollmentId:t},z(r,"POST","/v2/accounts/mfaEnrollment:withdraw",W(r,i))));this.enrolledFactors=this.enrolledFactors.filter(({uid:e})=>e!==t),await this.user._updateTokensIfNecessary(e),await this.user.reload()}catch(e){throw e}var r,i}}const pr=new WeakMap;function fr(e){const t=(0,c.getModularInstance)(e);return pr.has(t)||pr.set(t,hr._fromUser(t)),pr.get(t)}const mr='__sak';
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class gr{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(mr,'1'),this.storage.removeItem(mr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ir extends gr{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=He(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),r=this.localCache[t];n!==r&&e(t,r,n)}}onStorageEvent(e,t=!1){if(!e.key)return void this.forAllChangedKeys((e,t,n)=>{this.notifyListeners(e,n)});const n=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const e=this.storage.getItem(n);(t||this.localCache[n]!==e)&&this.notifyListeners(n,e)},i=this.storage.getItem(n);(0,c.isIE)()&&10===document.documentMode&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,10):r()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const e of Array.from(n))e(t?JSON.parse(t):t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent('storage',{key:e,oldValue:t,newValue:n}),!0)})},1e3)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener('storage',this.boundEventHandler)}detachListener(){window.removeEventListener('storage',this.boundEventHandler)}_addListener(e,t){0===Object.keys(this.listeners).length&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Ir.type='LOCAL';const _r=Ir;
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function yr(e){const t=e.replace(/[\\^$.*+?()[\]{}|]/g,'\\$&'),n=RegExp(`${t}=([^;]+)`);return document.cookie.match(n)?.[1]??null}function vr(e){return`${'http:'===window.location.protocol?'__dev_':'__HOST-'}FIREBASE_${e.split(':')[3]}`}class Tr{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(void 0===typeof window)return e;const t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set('finalTarget',e),t}async _isAvailable(){return!('boolean'==typeof isSecureContext&&!isSecureContext)&&('undefined'!=typeof navigator&&'undefined'!=typeof document&&(navigator.cookieEnabled??!0))}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;const t=vr(e);if(window.cookieStore){const e=await window.cookieStore.get(t);return e?.value}return yr(t)}async _remove(e){if(!this._isAvailable())return;if(!await this._get(e))return;const t=vr(e);document.cookie=`${t}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:'DELETE'}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;const n=vr(e);if(window.cookieStore){const e=e=>{const r=e.changed.find(e=>e.name===n);r&&t(r.value);e.deleted.find(e=>e.name===n)&&t(null)},r=()=>window.cookieStore.removeEventListener('change',e);return this.listenerUnsubscribes.set(t,r),window.cookieStore.addEventListener('change',e)}let r=yr(n);const i=setInterval(()=>{const e=yr(n);e!==r&&(t(e),r=e)},1e3);this.listenerUnsubscribes.set(t,()=>clearInterval(i))}_removeListener(e,t){const n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}}Tr.type='COOKIE';const wr=Tr;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Er extends gr{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Er.type='SESSION';const br=Er;
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Pr(e){return Promise.all(e.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(e){return{fulfilled:!1,reason:e}}}))}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ar{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(t=>t.isListeningto(e));if(t)return t;const n=new Ar(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:r,data:i}=t.data,s=this.handlersMap[r];if(!s?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:r});const o=Array.from(s).map(async e=>e(t.origin,i)),a=await Pr(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:r,response:a})}_subscribe(e,t){0===Object.keys(this.handlersMap).length&&this.eventTarget.addEventListener('message',this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),t&&0!==this.handlersMap[e].size||delete this.handlersMap[e],0===Object.keys(this.handlersMap).length&&this.eventTarget.removeEventListener('message',this.boundEventHandler)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function Sr(e="",t=10){let n='';for(let e=0;e<t;e++)n+=Math.floor(10*Math.random());return e+n}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */Ar.receivers=[];class kr{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener('message',e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const r='undefined'!=typeof MessageChannel?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,s;return new Promise((o,a)=>{const c=Sr('',20);r.port1.start();const u=setTimeout(()=>{a(new Error("unsupported_event"))},n);s={messageChannel:r,onMessage(e){const t=e;if(t.data.eventId===c)switch(t.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{a(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(t.data.response);break;default:clearTimeout(u),clearTimeout(i),a(new Error("invalid_response"))}}},this.handlers.add(s),r.port1.addEventListener('message',s.onMessage),this.target.postMessage({eventType:e,eventId:c,data:t},[r.port2])}).finally(()=>{s&&this.removeMessageHandler(s)})}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Or(){return window}function Rr(e){Or().location.href=e}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Nr(){return void 0!==Or().WorkerGlobalScope&&'function'==typeof Or().importScripts}async function Cr(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Dr='firebaseLocalStorageDb',Lr='firebaseLocalStorage',Mr='fbase_key',Ur=2500,jr='DB_TIMEOUT';class Fr{constructor(e){this.request=e}toPromise(e=2500){return new Promise((t,n)=>{let r=!1;const i=setTimeout(()=>{if(!r){r=!0;try{this.request.transaction?.abort()}catch{}n(new Error(jr))}},e);this.request.addEventListener('success',()=>{r||(r=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener('error',()=>{r||(r=!0,clearTimeout(i),n(this.request.error))})})}}function Vr(e,t){return e.transaction([Lr],t?'readwrite':'readonly').objectStore(Lr)}function xr(){const e=indexedDB.deleteDatabase(Dr);return new Fr(e).toPromise()}function Hr(){const e=indexedDB.open(Dr,1);return new Promise((t,n)=>{let r=!1;const i=setTimeout(()=>{r||(r=!0,n(new Error(jr)))},Ur);e.addEventListener('error',()=>{r||(r=!0,clearTimeout(i),n(e.error))}),e.addEventListener('upgradeneeded',()=>{const t=e.result;try{t.createObjectStore(Lr,{keyPath:Mr})}catch(e){r||(r=!0,clearTimeout(i),n(e))}}),e.addEventListener('success',async()=>{const s=e.result;if(r)s.close();else if(clearTimeout(i),s.objectStoreNames.contains(Lr))r=!0,t(s);else{s.close();try{await xr();const e=await Hr();r=!0,t(e)}catch(e){r||(r=!0,n(e))}}})})}async function qr(e,t,n,r=2500){const i=Vr(e,!0).put({[Mr]:t,value:n});return new Fr(i).toPromise(r)}async function Wr(e,t){const n=Vr(e,!1).get(t),r=await new Fr(n).toPromise();return void 0===r?null:r.value}function zr(e,t,n=2500){const r=Vr(e,!0).delete(t);return new Fr(r).toPromise(n)}class Gr{registerLifecycleListeners(){'undefined'!=typeof window&&'function'==typeof window.addEventListener&&(window.addEventListener('pagehide',this.onPageHide),window.addEventListener('pageshow',this.onPageShow))}unregisterLifecycleListeners(){'undefined'!=typeof window&&'function'==typeof window.removeEventListener&&(window.removeEventListener('pagehide',this.onPageHide),window.removeEventListener('pageshow',this.onPageShow))}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.isClosing=!1,this.pendingWrites=0,this._lastProbeTimedOut=!1,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopPolling(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&(this.isClosing=!1,Object.keys(this.listeners).length>0&&this.startPolling())},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=Hr();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e){let t=0;for(;;){let n,r=null;try{const t=this._openDb();return r=this.dbPromise,n=await t,await e(n)}catch(e){if(n)n.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){const e=this.dbPromise;this.dbPromise=null;try{(await e).close()}catch{}}if(e instanceof Error&&e.message===jr||t++>3)throw e}}}async initializeServiceWorkerMessaging(){return Nr()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ar._getInstance(Nr()?self:null),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Cr(),!this.activeServiceWorker)return;this.sender=new kr(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(this.sender&&this.activeServiceWorker&&(navigator?.serviceWorker?.controller||null)===this.activeServiceWorker)try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){this._lastProbeTimedOut=!1;try{return!!indexedDB&&(await this._withRetries(async e=>{await qr(e,mr,'1',800),await zr(e,mr,800)}),!0)}catch(e){this._lastProbeTimedOut=e instanceof Error&&e.message===jr}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>qr(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){try{const t=await this._withRetries(t=>Wr(t,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===jr&&null!=this.localCache[e])return this.localCache[e];throw t}}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>zr(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){if(this.isClosing)return[];try{const e=await this._withRetries(e=>{const t=Vr(e,!1).getAll();return new Fr(t).toPromise()});if(this.isClosing)return[];if(!e)return[];if(0!==this.pendingWrites)return[];const t=[],n=new Set;if(0!==e.length)for(const{fbase_key:r,value:i}of e)n.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(const e of Object.keys(this.localCache))this.localCache[e]&&!n.has(e)&&(this.notifyListeners(e,null),t.push(e));return t}catch(e){return this.isClosing||w(`Firebase Auth cross-tab polling failed with error: ${e}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const e of Array.from(n))e(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),800)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){0===Object.keys(this.listeners).length&&(this.startPolling(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&(this.stopPolling(),this.unregisterLifecycleListeners())}}Gr.type='LOCAL';const Kr=Gr;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function $r(e,t){return z(e,"POST","/v2/accounts/mfaSignIn:start",W(e,t))}function Br(e,t){return z(e,"POST","/v2/accounts/mfaSignIn:finalize",W(e,t))}function Jr(e,t){return z(e,"POST","/v2/accounts/mfaSignIn:finalize",W(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Yr=Xe('rcb'),Xr=new j(3e4,6e4);class Qr{constructor(){this.hostLanguage='',this.counter=0,this.librarySeparatelyLoaded=!!Or().grecaptcha?.render}load(e,t=""){return R(Zr(t),e,"argument-error"),this.shouldResolveImmediately(t)&&X(Or().grecaptcha)?Promise.resolve(Or().grecaptcha):new Promise((n,r)=>{const i=Or().setTimeout(()=>{r(P(e,"network-request-failed"))},Xr.get());Or()[Yr]=()=>{Or().clearTimeout(i),delete Or()[Yr];const s=Or().grecaptcha;if(!s||!X(s))return void r(P(e,"internal-error"));const o=s.render;s.render=(e,t)=>{const n=o(e,t);return this.counter++,n},this.hostLanguage=t,n(s)};Ye(`${Je.recaptchaV2Script}?${(0,c.querystring)({onload:Yr,render:'explicit',hl:t})}`).catch(()=>{clearTimeout(i),r(P(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){return!!Or().grecaptcha?.render&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}function Zr(e){return e.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(e)}class ei{async load(e){return new Ze(e)}clearedOneInstance(){}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ti='recaptcha',ni={theme:'light',type:'image'};class ri{constructor(e,t,n={...ni}){this.parameters=n,this.type=ti,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=$e(e),this.isInvisible='invisible'===this.parameters.size,R('undefined'!=typeof document,this.auth,"operation-not-supported-in-this-environment");const r='string'==typeof t?document.getElementById(t):t;R(r,this.auth,"argument-error"),this.container=r,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new ei:new Qr,this.validateStartingState()}async verify(){this.assertNotDestroyed();const e=await this.render(),t=this.getAssertedRecaptcha(),n=t.getResponse(e);return n||new Promise(n=>{const r=e=>{e&&(this.tokenChangeListeners.delete(r),n(e))};this.tokenChangeListeners.add(r),this.isInvisible&&t.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise||(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e})),this.renderPromise}_reset(){this.assertNotDestroyed(),null!==this.widgetId&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){R(!this.parameters.sitekey,this.auth,"argument-error"),R(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),R('undefined'!=typeof document,this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return t=>{if(this.tokenChangeListeners.forEach(e=>e(t)),'function'==typeof e)e(t);else if('string'==typeof e){const n=Or()[e];'function'==typeof n&&n(t)}}}assertNotDestroyed(){R(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){const t=document.createElement('div');e.appendChild(t),e=t}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){R(L()&&!Nr(),this.auth,"internal-error"),await ii(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);const e=await ee(this.auth);R(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return R(this.recaptcha,this.auth,"internal-error"),this.recaptcha}}function ii(){let e=null;return new Promise(t=>{'complete'!==document.readyState?(e=()=>t(),window.addEventListener('load',e)):t()}).catch(t=>{throw e&&window.removeEventListener('load',e),t})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class si{constructor(e,t){this.verificationId=e,this.onConfirmation=t}confirm(e){const t=Ft._fromVerification(this.verificationId,e);return this.onConfirmation(t)}}async function oi(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=$e(e),i=await ui(r,t,(0,c.getModularInstance)(n));return new si(i,e=>hn(r,e))}async function ai(e,t,n){const r=(0,c.getModularInstance)(e);await un(!1,r,"phone");const i=await ui(r.auth,t,(0,c.getModularInstance)(n));return new si(i,e=>pn(r,e))}async function ci(e,t,n){const r=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(S(r.auth));const i=await ui(r.auth,t,(0,c.getModularInstance)(n));return new si(i,e=>fn(r,e))}async function ui(e,t,n){if(!e._getRecaptchaConfig())try{await ut(e)}catch(e){console.log('Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.')}try{let r;if(r='string'==typeof t?{phoneNumber:t}:t,'session'in r){const t=r.session;if('phoneNumber'in r){R("enroll"===t.type,e,"internal-error");const i={idToken:t.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}},s=ct(e,i,"mfaSmsEnrollment",async(e,t)=>{if(t.phoneEnrollmentInfo.captchaResponse===it){R(n?.type===ti,e,"argument-error");return ur(e,await li(e,t,n))}return ur(e,t)},"PHONE_PROVIDER");return(await s.catch(e=>Promise.reject(e))).phoneSessionInfo.sessionInfo}{R("signin"===t.type,e,"internal-error");const i=r.multiFactorHint?.uid||r.multiFactorUid;R(i,e,"missing-multi-factor-info");const s={mfaPendingCredential:t.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}},o=ct(e,s,"mfaSmsSignIn",async(e,t)=>{if(t.phoneSignInInfo.captchaResponse===it){R(n?.type===ti,e,"argument-error");return $r(e,await li(e,t,n))}return $r(e,t)},"PHONE_PROVIDER");return(await o.catch(e=>Promise.reject(e))).phoneResponseInfo.sessionInfo}}{const t={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"},i=ct(e,t,"sendVerificationCode",async(e,t)=>{if(t.captchaResponse===it){R(n?.type===ti,e,"argument-error");return Dt(e,await li(e,t,n))}return Dt(e,t)},"PHONE_PROVIDER");return(await i.catch(e=>Promise.reject(e))).sessionInfo}}finally{n?._reset()}}async function di(e,t){const n=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(n.auth.app))return Promise.reject(S(n.auth));await cn(n,t)}async function li(e,t,n){R(n.type===ti,e,"argument-error");const r=await n.verify();R('string'==typeof r,e,"argument-error");const i={...t};if('phoneEnrollmentInfo'in i){const e=i.phoneEnrollmentInfo.phoneNumber,t=i.phoneEnrollmentInfo.captchaResponse,n=i.phoneEnrollmentInfo.clientType,s=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:e,recaptchaToken:r,captchaResponse:t,clientType:n,recaptchaVersion:s}}),i}if('phoneSignInInfo'in i){const e=i.phoneSignInInfo.captchaResponse,t=i.phoneSignInInfo.clientType,n=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:e,clientType:t,recaptchaVersion:n}}),i}return Object.assign(i,{recaptchaToken:r}),i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class hi{constructor(e){this.providerId=hi.PROVIDER_ID,this.auth=$e(e)}verifyPhoneNumber(e,t){return ui(this.auth,e,(0,c.getModularInstance)(t))}static credential(e,t){return Ft._fromVerification(e,t)}static credentialFromResult(e){const t=e;return hi.credentialFromTaggedObject(t)}static credentialFromError(e){return hi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{phoneNumber:t,temporaryProof:n}=e;return t&&n?Ft._fromTokenResponse(t,n):null}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function pi(e,t){return t?Pe(t):(R(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */hi.PROVIDER_ID="phone",hi.PHONE_SIGN_IN_METHOD="phone";class fi extends It{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Nt(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Nt(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Nt(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function mi(e){return ln(e.auth,new fi(e),e.bypassAuthState)}function gi(e){const{auth:t,user:n}=e;return R(n,t,"internal-error"),dn(n,new fi(e),e.bypassAuthState)}async function Ii(e){const{auth:t,user:n}=e;return R(n,t,"internal-error"),cn(n,new fi(e),e.bypassAuthState)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class _i{constructor(e,t,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise)return;if(await this.onExecution(),!this.pendingPromise)return;this.eventManager.registerConsumer(this)}catch(e){this.pendingPromise&&this.reject(e)}})}async onAuthEvent(e){if(!this.pendingPromise)return;const{urlResponse:t,sessionId:n,postBody:r,tenantId:i,error:s,type:o}=e;if(s)return void this.reject(s);const a={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(o)(a))}catch(e){this.reject(e)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return mi;case"linkViaPopup":case"linkViaRedirect":return Ii;case"reauthViaPopup":case"reauthViaRedirect":return gi;default:b(this.auth,"internal-error")}}resolve(e){C(this.pendingPromise,'Pending promise was never set'),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){C(this.pendingPromise,'Pending promise was never set'),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const yi=new j(2e3,1e4);async function vi(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(P(e,"operation-not-supported-in-this-environment"));const r=$e(e);k(e,t,zt);const i=pi(r,n);return new Ei(r,"signInViaPopup",t,i).executeNotNull()}async function Ti(e,t,n){const r=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(P(r.auth,"operation-not-supported-in-this-environment"));k(r.auth,t,zt);const i=pi(r.auth,n);return new Ei(r.auth,"reauthViaPopup",t,i,r).executeNotNull()}async function wi(e,t,n){const r=(0,c.getModularInstance)(e);k(r.auth,t,zt);const i=pi(r.auth,n);return new Ei(r.auth,"linkViaPopup",t,i,r).executeNotNull()}class Ei extends _i{constructor(e,t,n,r,i){super(e,t,r,i),this.provider=n,this.authWindow=null,this.pollId=null,Ei.currentPopupAction&&Ei.currentPopupAction.cancel(),Ei.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return R(e,this.auth,"internal-error"),e}async onExecution(){C(1===this.filter.length,'Popup operations only handle one event');const e=Sr();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(e=>{this.reject(e)}),this.resolver._isIframeWebStorageSupported(this.auth,e=>{e||this.reject(P(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(P(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Ei.currentPopupAction=null}pollUserCancellation(){const e=()=>{this.authWindow?.window?.closed?this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(P(this.auth,"popup-closed-by-user"))},8e3):this.pollId=window.setTimeout(e,yi.get())};e()}}Ei.currentPopupAction=null;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const bi='pendingRedirect',Pi=new Map;class Ai extends _i{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=Pi.get(this.auth._key());if(!e){try{const t=await Si(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(t)}catch(t){e=()=>Promise.reject(t)}Pi.set(this.auth._key(),e)}return this.bypassAuthState||Pi.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if("signInViaRedirect"===e.type)return super.onAuthEvent(e);if("unknown"!==e.type){if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}else this.resolve(null)}async onExecution(){}cleanUp(){}}async function Si(e,t){const n=Ci(t),r=Ni(e);if(!await r._isAvailable())return!1;const i='true'===await r._get(n);return await r._remove(n),i}async function ki(e,t){return Ni(e)._set(Ci(t),'true')}function Oi(){Pi.clear()}function Ri(e,t){Pi.set(e._key(),t)}function Ni(e){return Pe(e._redirectPersistence)}function Ci(e){return ke(bi,e.config.apiKey,e.name)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Di(e,t,n){return Li(e,t,n)}async function Li(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=$e(e);k(e,t,zt),await r._initializationPromise;const i=pi(r,n);return await ki(i,r),i._openRedirect(r,t,"signInViaRedirect")}function Mi(e,t,n){return Ui(e,t,n)}async function Ui(e,t,n){const r=(0,c.getModularInstance)(e);if(k(r.auth,t,zt),(0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(S(r.auth));await r.auth._initializationPromise;const i=pi(r.auth,n);await ki(i,r.auth);const s=await Hi(r);return i._openRedirect(r.auth,t,"reauthViaRedirect",s)}function ji(e,t,n){return Fi(e,t,n)}async function Fi(e,t,n){const r=(0,c.getModularInstance)(e);k(r.auth,t,zt),await r.auth._initializationPromise;const i=pi(r.auth,n);await un(!1,r,t.providerId),await ki(i,r.auth);const s=await Hi(r);return i._openRedirect(r.auth,t,"linkViaRedirect",s)}async function Vi(e,t){return await $e(e)._initializationPromise,xi(e,t,!1)}async function xi(e,t,n=!1){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(S(e));const r=$e(e),i=pi(r,t),s=new Ai(r,i,n),o=await s.execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,t)),o}async function Hi(e){const t=Sr(`${e.uid}:::`);return e._redirectEventId=t,await e.auth._setRedirectUser(e),await e.auth._persistUserIfCurrent(e),t}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class qi{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Gi(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!zi(e)){const n=e.error.code?.split('auth/')[1]||"internal-error";t.onError(P(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=null===t.eventId||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=6e5&&this.cachedEventUids.clear(),this.cachedEventUids.has(Wi(e))}saveEventToCache(e){this.cachedEventUids.add(Wi(e)),this.lastProcessedEventTime=Date.now()}}function Wi(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(e=>e).join('-')}function zi({type:e,error:t}){return"unknown"===e&&"auth/no-auth-event"===t?.code}function Gi(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return zi(e);default:return!1}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Ki(e,t={}){return z(e,"GET","/v1/projects",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const $i=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Bi=/^https?/;async function Ji(e){if(e.config.emulator)return;const{authorizedDomains:t}=await Ki(e);for(const e of t)try{if(Yi(e))return}catch{}b(e,"unauthorized-domain")}function Yi(e){const t=D(),{protocol:n,hostname:r}=new URL(t);if(e.startsWith('chrome-extension://')){const i=new URL(e);return''===i.hostname&&''===r?'chrome-extension:'===n&&e.replace('chrome-extension://','')===t.replace('chrome-extension://',''):'chrome-extension:'===n&&i.hostname===r}if(!Bi.test(n))return!1;if($i.test(e))return r===e;const i=e.replace(/\./g,'\\.');return new RegExp('^(.+\\.'+i+'|'+i+')$','i').test(r)}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Xi=new j(3e4,6e4);function Qi(){const e=Or().___jsl;if(e?.H)for(const t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let t=0;t<e.CP.length;t++)e.CP[t]=null}function Zi(e){return new Promise((t,n)=>{function r(){Qi(),gapi.load('gapi.iframes',{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{Qi(),n(P(e,"network-request-failed"))},timeout:Xi.get()})}if(Or().gapi?.iframes?.Iframe)t(gapi.iframes.getContext());else{if(!Or().gapi?.load){const t=Xe('iframefcb');return Or()[t]=()=>{gapi.load?r():n(P(e,"network-request-failed"))},Ye(`${Je.gapiScript}?onload=${t}`).catch(e=>n(e))}r()}}).catch(e=>{throw es=null,e})}let es=null;function ts(e){return es=es||Zi(e),es}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ns=new j(5e3,15e3),rs={style:{position:'absolute',top:'-100px',width:'1px',height:'1px'},'aria-hidden':'true',tabindex:'-1'},is=new Map([["identitytoolkit.googleapis.com",'p'],['staging-identitytoolkit.sandbox.googleapis.com','s'],['test-identitytoolkit.sandbox.googleapis.com','t']]);function ss(e){const t=e.config;R(t.authDomain,e,"auth-domain-config-required");const n=t.emulator?F(t,"emulator/auth/iframe"):`https://${e.config.authDomain}/__/auth/iframe`,r={apiKey:t.apiKey,appName:e.name,v:a.SDK_VERSION},i=is.get(e.config.apiHost);i&&(r.eid=i);const s=e._getFrameworks();return s.length&&(r.fw=s.join(',')),`${n}?${(0,c.querystring)(r).slice(1)}`}async function os(e){const t=await ts(e),n=Or().gapi;return R(n,e,"internal-error"),t.open({where:document.body,url:ss(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:rs,dontclear:!0},t=>new Promise(async(n,r)=>{await t.restyle({setHideOnLeave:!1});const i=P(e,"network-request-failed"),s=Or().setTimeout(()=>{r(i)},ns.get());function o(){Or().clearTimeout(s),n(t)}t.ping(o).then(o,()=>{r(i)})}))}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const as={location:'yes',resizable:'yes',statusbar:'yes',toolbar:'no'};class cs{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch(e){}}}function us(e,t,n,r=500,i=600){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a='';const u={...as,width:r.toString(),height:i.toString(),top:s,left:o},d=(0,c.getUA)().toLowerCase();n&&(a=De(d)?"_blank":n),Ne(d)&&(t=t||"http://localhost",u.scrollbars='yes');const l=Object.entries(u).reduce((e,[t,n])=>`${e}${t}=${n},`,'');if(xe(d)&&'_self'!==a)return ds(t||'',a),new cs(null);const h=window.open(t||'',a,l);R(h,e,"popup-blocked");try{h.focus()}catch(e){}return new cs(h)}function ds(e,t){const n=document.createElement('a');n.href=e,n.target=t;const r=document.createEvent('MouseEvent');r.initMouseEvent('click',!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ls='__/auth/handler',hs='emulator/auth/handler',ps=encodeURIComponent('fac');async function fs(e,t,n,r,i,s){R(e.config.authDomain,e,"auth-domain-config-required"),R(e.config.apiKey,e,"invalid-api-key");const o={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:r,v:a.SDK_VERSION,eventId:i};if(t instanceof zt){t.setDefaultLanguage(e.languageCode),o.providerId=t.providerId||'',(0,c.isEmpty)(t.getCustomParameters())||(o.customParameters=JSON.stringify(t.getCustomParameters()));for(const[e,t]of Object.entries(s||{}))o[e]=t}if(t instanceof Gt){const e=t.getScopes().filter(e=>''!==e);e.length>0&&(o.scopes=e.join(','))}e.tenantId&&(o.tid=e.tenantId);const u=o;for(const e of Object.keys(u))void 0===u[e]&&delete u[e];const d=await e._getAppCheckToken(),l=d?`#${ps}=${encodeURIComponent(d)}`:'';return`${ms(e)}?${(0,c.querystring)(u).slice(1)}${l}`}function ms({config:e}){return e.emulator?F(e,hs):`https://${e.authDomain}/${ls}`}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const gs='webStorageSupport';const Is=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=br,this._completeRedirectFn=xi,this._overrideRedirectResult=Ri}async _openPopup(e,t,n,r){C(this.eventManagers[e._key()]?.manager,'_initialize() not called before _openPopup()');return us(e,await fs(e,t,n,D(),r),Sr())}async _openRedirect(e,t,n,r){await this._originValidation(e);return Rr(await fs(e,t,n,D(),r)),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:e,promise:n}=this.eventManagers[t];return e?Promise.resolve(e):(C(n,'If manager is not set, promise should be'),n)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await os(e),n=new qi(e);return t.register('authEvent',t=>{R(t?.authEvent,e,"invalid-auth-event");return{status:n.onEvent(t.authEvent)?"ACK":"ERROR"}},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(gs,{type:gs},n=>{const r=n?.[0]?.[gs];void 0!==r&&t(!!r),b(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Ji(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return He()||Ce()||Fe()}};class _s{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return N('unexpected MultiFactorSessionType')}}}class ys extends _s{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new ys(e)}_finalizeEnroll(e,t,n){return dr(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Br(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class vs{constructor(){}static assertion(e){return ys._fromCredential(e)}}vs.FACTOR_ID='phone';class Ts{static assertionForEnrollment(e,t){return ws._fromSecret(e,t)}static assertionForSignIn(e,t){return ws._fromEnrollmentId(e,t)}static async generateSecret(e){const t=e;R(void 0!==t.user?.auth,"internal-error");const n=await(r=t.user.auth,i={idToken:t.credential,totpEnrollmentInfo:{}},z(r,"POST","/v2/accounts/mfaEnrollment:start",W(r,i)));var r,i;return Es._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}}Ts.FACTOR_ID="totp";class ws extends _s{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new ws(t,void 0,e)}static _fromEnrollmentId(e,t){return new ws(t,e)}async _finalizeEnroll(e,t,n){return R(void 0!==this.secret,e,"argument-error"),lr(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){R(void 0!==this.enrollmentId&&void 0!==this.otp,e,"argument-error");const n={verificationCode:this.otp};return Jr(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}}class Es{constructor(e,t,n,r,i,s,o){this.sessionInfo=s,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new Es(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(bs(e)||bs(t))&&(n=!0),n&&(bs(e)&&(e=this.auth.currentUser?.email||'unknownuser'),bs(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function bs(e){return void 0===e||0===e?.length}var Ps="@firebase/auth",As="1.13.11";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Ss{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(e)}}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(t=>{e(t?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){R(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ks(e){switch(e){case"Node":return'node';case"ReactNative":return'rn';case"Worker":return'webworker';case"Cordova":return'cordova';case"WebExtension":return'web-extension';default:return}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Os=(0,c.getExperimentalSetting)('authIdTokenMaxAge')||300;let Rs=null;const Ns=e=>async t=>{const n=t&&await t.getIdTokenResult(),r=n&&((new Date).getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>Os)return;const i=n?.token;Rs!==i&&(Rs=i,await fetch(e,{method:i?'POST':'DELETE',headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Cs(e=(0,a.getApp)()){const t=(0,a._getProvider)(e,'auth');if(t.isInitialized())return t.getImmediate();const n=dt(e,{popupRedirectResolver:Is,persistence:[Kr,_r,br]}),r=(0,c.getExperimentalSetting)('authTokenSyncURL');if(r&&'boolean'==typeof isSecureContext&&isSecureContext){const e=new URL(r,location.origin);if(location.origin===e.origin){const t=Ns(e.toString());Zn(n,t,()=>t(n.currentUser)),Qn(n,e=>t(e))}}const i=(0,c.getDefaultEmulatorHost)('auth');return i&&ht(n,`http://${i}`),n}var Ds;Je={loadJS:function(e){return new Promise((t,n)=>{const r=document.createElement('script');try{(0,a._setTrustedScriptSrc)(r,e)}catch(e){return void n(e)}r.onload=t,r.onerror=e=>{const t=P("internal-error");t.customData=e,n(t)},r.type='text/javascript',r.charset='UTF-8',(document.getElementsByTagName('head')?.[0]??document).appendChild(r)})},gapiScript:'https://apis.google.com/js/api.js',recaptchaV2Script:'https://www.google.com/recaptcha/api.js',recaptchaEnterpriseScript:'https://www.google.com/recaptcha/enterprise.js?render='},Ds="Browser",(0,a._registerComponent)(new d.Component("auth",(e,{options:t})=>{const n=e.getProvider('app').getImmediate(),r=e.getProvider('heartbeat'),i=e.getProvider('app-check-internal'),{apiKey:s,authDomain:o}=n.options;R(s&&!s.includes(':'),"invalid-api-key",{appName:n.name});const a={apiKey:s,authDomain:o,clientPlatform:Ds,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:qe(Ds)},c=new Ke(n,r,i,a);return lt(c,t),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),(0,a._registerComponent)(new d.Component("auth-internal",e=>(e=>new Ss(e))($e(e.getProvider("auth").getImmediate())),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,a.registerVersion)(Ps,As,ks(Ds)),(0,a.registerVersion)(Ps,As,'esm2020')},1383,[1384,1386,1388,1385]);
__d(function(g,r,_i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"FirebaseError",{enumerable:!0,get:function(){return n.FirebaseError}}),Object.defineProperty(_e,"SDK_VERSION",{enumerable:!0,get:function(){return oe}}),Object.defineProperty(_e,"_DEFAULT_ENTRY_NAME",{enumerable:!0,get:function(){return H}}),Object.defineProperty(_e,"_addComponent",{enumerable:!0,get:function(){return W}}),Object.defineProperty(_e,"_addOrOverwriteComponent",{enumerable:!0,get:function(){return q}}),Object.defineProperty(_e,"_apps",{enumerable:!0,get:function(){return U}}),Object.defineProperty(_e,"_clearComponents",{enumerable:!0,get:function(){return ee}}),Object.defineProperty(_e,"_components",{enumerable:!0,get:function(){return J}}),Object.defineProperty(_e,"_getProvider",{enumerable:!0,get:function(){return Y}}),Object.defineProperty(_e,"_isFirebaseApp",{enumerable:!0,get:function(){return Q}}),Object.defineProperty(_e,"_isFirebaseServerApp",{enumerable:!0,get:function(){return Z}}),Object.defineProperty(_e,"_isFirebaseServerAppSettings",{enumerable:!0,get:function(){return X}}),Object.defineProperty(_e,"_registerComponent",{enumerable:!0,get:function(){return K}}),Object.defineProperty(_e,"_removeServiceInstance",{enumerable:!0,get:function(){return G}}),Object.defineProperty(_e,"_serverApps",{enumerable:!0,get:function(){return V}}),Object.defineProperty(_e,"_setTrustedScriptSrc",{enumerable:!0,get:function(){return Ne}}),Object.defineProperty(_e,"deleteApp",{enumerable:!0,get:function(){return fe}}),Object.defineProperty(_e,"getApp",{enumerable:!0,get:function(){return pe}}),Object.defineProperty(_e,"getApps",{enumerable:!0,get:function(){return le}}),Object.defineProperty(_e,"initializeApp",{enumerable:!0,get:function(){return se}}),Object.defineProperty(_e,"initializeServerApp",{enumerable:!0,get:function(){return ce}}),Object.defineProperty(_e,"onLog",{enumerable:!0,get:function(){return he}}),Object.defineProperty(_e,"registerVersion",{enumerable:!0,get:function(){return ue}}),Object.defineProperty(_e,"setLogLevel",{enumerable:!0,get:function(){return de}});var e=r(d[0]),t=r(d[1]),n=r(d[2]),i=r(d[3]);
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class o{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(s(e)){const t=e.getImmediate();return`${t.library}/${t.version}`}return null}).filter(e=>e).join(' ')}}function s(e){const t=e.getComponent();return"VERSION"===t?.type}const c="@firebase/app",p="0.16.7",l=new t.Logger('@firebase/app'),f="@firebase/app-compat",u="@firebase/analytics-compat",h="@firebase/analytics",b="@firebase/app-check-compat",w="@firebase/app-check",y="@firebase/auth",v="@firebase/auth-compat",C="@firebase/crashlytics",_="@firebase/database",D="@firebase/data-connect",O="@firebase/database-compat",P="@firebase/functions",E="@firebase/functions-compat",S="@firebase/installations",j="@firebase/installations-compat",A="@firebase/messaging",I="@firebase/messaging-compat",k="@firebase/performance",$="@firebase/performance-compat",F="@firebase/remote-config",N="@firebase/remote-config-compat",T="@firebase/storage",R="@firebase/storage-compat",x="@firebase/firestore",B="@firebase/ai",L="@firebase/firestore-compat",z="firebase",H='[DEFAULT]',M={[c]:'fire-core',[f]:'fire-core-compat',[h]:'fire-analytics',[u]:'fire-analytics-compat',[w]:'fire-app-check',[b]:'fire-app-check-compat',[y]:'fire-auth',[v]:'fire-auth-compat',[C]:'fire-cls',[_]:'fire-rtdb',[D]:'fire-data-connect',[O]:'fire-rtdb-compat',[P]:'fire-fn',[E]:'fire-fn-compat',[S]:'fire-iid',[j]:'fire-iid-compat',[A]:'fire-fcm',[I]:'fire-fcm-compat',[k]:'fire-perf',[$]:'fire-perf-compat',[F]:'fire-rc',[N]:'fire-rc-compat',[T]:'fire-gcs',[R]:'fire-gcs-compat',[x]:'fire-fst',[L]:'fire-fst-compat',[B]:'fire-vertex','fire-js':'fire-js',[z]:'fire-js-all'},U=new Map,V=new Map,J=new Map;function W(e,t){try{e.container.addComponent(t)}catch(n){l.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function q(e,t){e.container.addOrOverwriteComponent(t)}function K(e){const t=e.name;if(J.has(t))return l.debug(`There were multiple attempts to register component ${t}.`),!1;J.set(t,e);for(const t of U.values())W(t,e);for(const t of V.values())W(t,e);return!0}function Y(e,t){const n=e.container.getProvider('heartbeat').getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function G(e,t,n=H){Y(e,t).clearInstance(n)}function Q(e){return void 0!==e.options}function X(e){return!Q(e)&&('authIdToken'in e||'appCheckToken'in e||'releaseOnDeref'in e||'automaticDataCollectionEnabled'in e)}function Z(e){return null!=e&&void 0!==e.settings}function ee(){J.clear()}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const te={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":'Firebase Server App has been deleted',"no-options":'Need to provide options, when not being deployed to hosting via source.',"invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":'First argument to `onLog` must be null or a function.',"idb-open":'Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.',"idb-get":'Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.',"idb-set":'Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.',"idb-delete":'Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.',"finalization-registry-not-supported":'FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.',"invalid-server-app-environment":'FirebaseServerApp is not for use in browser environments.'},re=new n.ErrorFactory('app','Firebase',te);
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class ae{constructor(t,n,i){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new e.Component('app',()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw re.create("app-deleted",{appName:this._name})}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ne(e,t){const i=(0,n.base64Decode)(e.split('.')[1]);if(null===i)return void console.error(`FirebaseServerApp ${t} is invalid: second part could not be parsed.`);if(void 0===JSON.parse(i).exp)return void console.error(`FirebaseServerApp ${t} is invalid: expiration claim could not be parsed`);1e3*JSON.parse(i).exp-(new Date).getTime()<=0&&console.error(`FirebaseServerApp ${t} is invalid: the token has expired.`)}class ie extends ae{constructor(e,t,n,i){const o=void 0===t.automaticDataCollectionEnabled||t.automaticDataCollectionEnabled,s={name:n,automaticDataCollectionEnabled:o};if(void 0!==e.apiKey)super(e,s,i);else{super(e.options,s,i)}this._serverConfig={automaticDataCollectionEnabled:o,...t},this._serverConfig.authIdToken&&ne(this._serverConfig.authIdToken,'authIdToken'),this._serverConfig.appCheckToken&&ne(this._serverConfig.appCheckToken,'appCheckToken'),this._finalizationRegistry=null,'undefined'!=typeof FinalizationRegistry&&(this._finalizationRegistry=new FinalizationRegistry(()=>{this.automaticCleanup()})),this._refCount=0,this.incRefCount(this._serverConfig.releaseOnDeref),this._serverConfig.releaseOnDeref=void 0,t.releaseOnDeref=void 0,ue(c,p,'serverapp')}toJSON(){}get refCount(){return this._refCount}incRefCount(e){this.isDeleted||(this._refCount++,void 0!==e&&null!==this._finalizationRegistry&&this._finalizationRegistry.register(e,this))}decRefCount(){return this.isDeleted?0:--this._refCount}automaticCleanup(){this.isDeleted||fe(this)}get settings(){return this.checkDestroyed(),this._serverConfig}checkDestroyed(){if(this.isDeleted)throw re.create("server-app-deleted")}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const oe="13.4.0";function se(t,i={}){let o=t;if('object'!=typeof i){i={name:i}}const s={name:H,automaticDataCollectionEnabled:!0,...i},c=s.name;if('string'!=typeof c||!c)throw re.create("bad-app-name",{appName:String(c)});if(o||(o=(0,n.getDefaultAppConfig)()),!o)throw re.create("no-options");const p=U.get(c);if(p){if((0,n.deepEqual)(o,p.options)){if((0,n.deepEqual)(s,p.config))return p;throw re.create("duplicate-app",{appName:c,mismatchedParam:'config',oldValue:JSON.stringify(p.config),newValue:JSON.stringify(s)})}throw re.create("duplicate-app",{appName:c,mismatchedParam:'options',oldValue:JSON.stringify(p.options),newValue:JSON.stringify(o)})}const l=new e.ComponentContainer(c);for(const e of J.values())l.addComponent(e);const f=new ae(o,s,l);return U.set(c,f),f}function ce(t,i={}){if((0,n.isBrowser)()&&!(0,n.isWebWorker)())throw re.create("invalid-server-app-environment");let o,s=i||{};if(t&&(Q(t)?o=t.options:X(t)?s=t:o=t),void 0===s.automaticDataCollectionEnabled&&(s.automaticDataCollectionEnabled=!0),o||(o=(0,n.getDefaultAppConfig)()),!o)throw re.create("no-options");const c={...s,...o};void 0!==c.releaseOnDeref&&delete c.releaseOnDeref;if(void 0!==s.releaseOnDeref&&'undefined'==typeof FinalizationRegistry)throw re.create("finalization-registry-not-supported",{});const p=''+(l=JSON.stringify(c),[...l].reduce((e,t)=>Math.imul(31,e)+t.charCodeAt(0)|0,0));var l;const f=V.get(p);if(f)return f.incRefCount(s.releaseOnDeref),f;const u=new e.ComponentContainer(p);for(const e of J.values())u.addComponent(e);const h=new ie(o,s,p,u);return V.set(p,h),h}function pe(e=H){const t=U.get(e);if(!t&&e===H&&(0,n.getDefaultAppConfig)())return se();if(!t)throw re.create("no-app",{appName:e});return t}function le(){return Array.from(U.values())}async function fe(e){let t=!1;const n=e.name;if(U.has(n))t=!0,U.delete(n);else if(V.has(n)){e.decRefCount()<=0&&(V.delete(n),t=!0)}t&&(await Promise.all(e.container.getProviders().map(e=>e.delete())),e.isDeleted=!0)}function ue(t,n,i){let o=M[t]??t;i&&(o+=`-${i}`);const s=o.match(/\s|\//),c=n.match(/\s|\//);if(s||c){const e=[`Unable to register library "${o}" with version "${n}":`];return s&&e.push(`library name "${o}" contains illegal characters (whitespace or "/")`),s&&c&&e.push('and'),c&&e.push(`version name "${n}" contains illegal characters (whitespace or "/")`),void l.warn(e.join(' '))}K(new e.Component(`${o}-version`,()=>({library:o,version:n}),"VERSION"))}function he(e,n){if(null!==e&&'function'!=typeof e)throw re.create("invalid-log-argument");(0,t.setUserLogHandler)(e,n)}function de(e){(0,t.setLogLevel)(e)}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const be='firebase-heartbeat-store';let ge=null;function me(){return ge||(ge=(0,i.openDB)("firebase-heartbeat-database",1,{upgrade:(e,t)=>{if(0===t)try{e.createObjectStore(be)}catch(e){console.warn(e)}}}).catch(e=>{throw re.create("idb-open",{originalErrorMessage:e.message})})),ge}async function we(e){try{const t=(await me()).transaction(be),n=await t.objectStore(be).get(ve(e));return await t.done,n}catch(e){if(e instanceof n.FirebaseError)l.warn(e.message);else{const t=re.create("idb-get",{originalErrorMessage:e?.message});l.warn(t.message)}}}async function ye(e,t){try{const n=(await me()).transaction(be,'readwrite'),i=n.objectStore(be);await i.put(t,ve(e)),await n.done}catch(e){if(e instanceof n.FirebaseError)l.warn(e.message);else{const t=re.create("idb-set",{originalErrorMessage:e?.message});l.warn(t.message)}}}function ve(e){return`${e.name}!${e.options.appId}`}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ce{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider('app').getImmediate();this._storage=new Pe(t),this._heartbeatsCachePromise=this._storage.read().then(e=>(this._heartbeatsCache=e,e))}async triggerHeartbeat(){try{const e=this.container.getProvider('platform-logger').getImmediate().getPlatformInfoString(),t=De();if(null==this._heartbeatsCache?.heartbeats&&(this._heartbeatsCache=await this._heartbeatsCachePromise,null==this._heartbeatsCache?.heartbeats))return;if(this._heartbeatsCache.lastSentHeartbeatDate===t||this._heartbeatsCache.heartbeats.some(e=>e.date===t))return;if(this._heartbeatsCache.heartbeats.push({date:t,agent:e}),this._heartbeatsCache.heartbeats.length>30){const e=Se(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(e,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){l.warn(e)}}async getHeartbeatsHeader(){try{if(null===this._heartbeatsCache&&await this._heartbeatsCachePromise,null==this._heartbeatsCache?.heartbeats||0===this._heartbeatsCache.heartbeats.length)return'';const e=De(),{heartbeatsToSend:t,unsentEntries:i}=Oe(this._heartbeatsCache.heartbeats),o=(0,n.base64urlEncodeWithoutPadding)(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return l.warn(e),''}}}function De(){return(new Date).toISOString().substring(0,10)}function Oe(e,t=1024){const n=[];let i=e.slice();for(const o of e){const e=n.find(e=>e.agent===o.agent);if(e){if(e.dates.push(o.date),Ee(n)>t){e.dates.pop();break}}else if(n.push({agent:o.agent,dates:[o.date]}),Ee(n)>t){n.pop();break}i=i.slice(1)}return{heartbeatsToSend:n,unsentEntries:i}}class Pe{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return!!(0,n.isIndexedDBAvailable)()&&(0,n.validateIndexedDBOpenable)().then(()=>!0).catch(()=>!1)}async read(){if(await this._canUseIndexedDBPromise){const e=await we(this.app);return e?.heartbeats?e:{heartbeats:[]}}return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return ye(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:e.heartbeats})}}async add(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return ye(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:[...t.heartbeats,...e.heartbeats]})}}}function Ee(e){return(0,n.base64urlEncodeWithoutPadding)(JSON.stringify({version:2,heartbeats:e})).length}function Se(e){if(0===e.length)return-1;let t=0,n=e[0].date;for(let i=1;i<e.length;i++)e[i].date<n&&(n=e[i].date,t=i);return t}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const je='firebase-js-sdk-policy',Ae=['https://www.googletagmanager.com/gtag/js','https://apis.google.com/js/api.js','https://www.google.com/recaptcha/api.js','https://www.google.com/recaptcha/enterprise.js'];let Ie,ke=!1;function $e(e){if(!Ae.some(t=>e.startsWith(t)&&(e.length===t.length||'?'===e.charAt(t.length))))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${e}`);return e}function Fe(){if(void 0===Ie){Ie=null;const e='undefined'!=typeof window?window.trustedTypes:void 0;if(e?.createPolicy)try{Ie=e.createPolicy(je,{createScriptURL:$e})}catch{ke=!0}}return Ie}function Ne(e,t){$e(t);const n=Fe();if(n)e.src=n.createScriptURL(t);else try{e.src=t}catch(e){throw ke&&l.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${je}" Trusted Types policy. To fix this, add "${je}" to the trusted-types directive of the page's Content-Security-Policy.`),e}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */var Te;Te='',K(new e.Component('platform-logger',e=>new o(e),"PRIVATE")),K(new e.Component('heartbeat',e=>new Ce(e),"PRIVATE")),ue(c,p,Te),ue(c,p,'esm2020'),ue('fire-js','')},1384,[1385,1388,1386,1389]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"Component",{enumerable:!0,get:function(){return t}}),Object.defineProperty(_e,"ComponentContainer",{enumerable:!0,get:function(){return c}}),Object.defineProperty(_e,"Provider",{enumerable:!0,get:function(){return s}});var e=r(d[0]);class t{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const n='[DEFAULT]';
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class s{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const t=new e.Deferred;if(this.instancesDeferred.set(n,t),this.isInitialized(n)||this.shouldAutoInitialize())try{const e=this.getOrInitializeService({instanceIdentifier:n});e&&t.resolve(e)}catch(e){}}return this.instancesDeferred.get(n).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(!this.isInitialized(t)&&!this.shouldAutoInitialize()){if(n)return null;throw Error(`Service ${this.name} is not available`)}try{return this.getOrInitializeService({instanceIdentifier:t})}catch(e){if(n)return null;throw e}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,this.shouldAutoInitialize()){if(o(e))try{this.getOrInitializeService({instanceIdentifier:n})}catch(e){}for(const[e,t]of this.instancesDeferred.entries()){const n=this.normalizeInstanceIdentifier(e);try{const e=this.getOrInitializeService({instanceIdentifier:n});t.resolve(e)}catch(e){}}}}clearInstance(e=n){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(e=>'INTERNAL'in e).map(e=>e.INTERNAL.delete()),...e.filter(e=>'_delete'in e).map(e=>e._delete())])}isComponentSet(){return null!=this.component}isInitialized(e=n){return this.instances.has(e)}getOptions(e=n){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[e,t]of this.instancesDeferred.entries()){n===this.normalizeInstanceIdentifier(e)&&t.resolve(s)}return s}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);const o=this.instances.get(n);return o&&e(o,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:(o=e,o===n?void 0:o),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}var o;return s||null}normalizeInstanceIdentifier(e=n){return this.component?this.component.multipleInstances?e:n:e}shouldAutoInitialize(){return!!this.component&&"EXPLICIT"!==this.component.instantiationMode}}function o(e){return"EAGER"===e.instantiationMode}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class c{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new s(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}},1385,[1386]);
__d(function(g,r,_i,_a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"CONSTANTS",{enumerable:!0,get:function(){return t}}),Object.defineProperty(_e,"DecodeBase64StringError",{enumerable:!0,get:function(){return u}}),Object.defineProperty(_e,"Deferred",{enumerable:!0,get:function(){return v}}),Object.defineProperty(_e,"ErrorFactory",{enumerable:!0,get:function(){return H}}),Object.defineProperty(_e,"FirebaseError",{enumerable:!0,get:function(){return z}}),Object.defineProperty(_e,"MAX_VALUE_MILLIS",{enumerable:!0,get:function(){return Ae}}),Object.defineProperty(_e,"RANDOM_FACTOR",{enumerable:!0,get:function(){return we}}),Object.defineProperty(_e,"Sha1",{enumerable:!0,get:function(){return fe}}),Object.defineProperty(_e,"areCookiesEnabled",{enumerable:!0,get:function(){return $}}),Object.defineProperty(_e,"assert",{enumerable:!0,get:function(){return n}}),Object.defineProperty(_e,"assertionError",{enumerable:!0,get:function(){return o}}),Object.defineProperty(_e,"async",{enumerable:!0,get:function(){return de}}),Object.defineProperty(_e,"base64",{enumerable:!0,get:function(){return c}}),Object.defineProperty(_e,"base64Decode",{enumerable:!0,get:function(){return l}}),Object.defineProperty(_e,"base64Encode",{enumerable:!0,get:function(){return a}}),Object.defineProperty(_e,"base64urlEncodeWithoutPadding",{enumerable:!0,get:function(){return f}}),Object.defineProperty(_e,"calculateBackoffMillis",{enumerable:!0,get:function(){return Ce}}),Object.defineProperty(_e,"contains",{enumerable:!0,get:function(){return ee}}),Object.defineProperty(_e,"createMockUserToken",{enumerable:!0,get:function(){return A}}),Object.defineProperty(_e,"createSubscribe",{enumerable:!0,get:function(){return le}}),Object.defineProperty(_e,"decode",{enumerable:!0,get:function(){return K}}),Object.defineProperty(_e,"deepCopy",{enumerable:!0,get:function(){return h}}),Object.defineProperty(_e,"deepEqual",{enumerable:!0,get:function(){return oe}}),Object.defineProperty(_e,"deepExtend",{enumerable:!0,get:function(){return d}}),Object.defineProperty(_e,"errorPrefix",{enumerable:!0,get:function(){return ye}}),Object.defineProperty(_e,"extractQuerystring",{enumerable:!0,get:function(){return ae}}),Object.defineProperty(_e,"generateSHA256Hash",{enumerable:!0,get:function(){return Be}}),Object.defineProperty(_e,"getDefaultAppConfig",{enumerable:!0,get:function(){return S}}),Object.defineProperty(_e,"getDefaultEmulatorHost",{enumerable:!0,get:function(){return j}}),Object.defineProperty(_e,"getDefaultEmulatorHostnameAndPort",{enumerable:!0,get:function(){return E}}),Object.defineProperty(_e,"getDefaults",{enumerable:!0,get:function(){return _}}),Object.defineProperty(_e,"getExperimentalSetting",{enumerable:!0,get:function(){return P}}),Object.defineProperty(_e,"getGlobal",{enumerable:!0,get:function(){return p}}),Object.defineProperty(_e,"getModularInstance",{enumerable:!0,get:function(){return ke}}),Object.defineProperty(_e,"getUA",{enumerable:!0,get:function(){return w}}),Object.defineProperty(_e,"isAdmin",{enumerable:!0,get:function(){return Z}}),Object.defineProperty(_e,"isBrowser",{enumerable:!0,get:function(){return T}}),Object.defineProperty(_e,"isBrowserExtension",{enumerable:!0,get:function(){return M}}),Object.defineProperty(_e,"isCloudWorkstation",{enumerable:!0,get:function(){return Ne}}),Object.defineProperty(_e,"isCloudflareWorker",{enumerable:!0,get:function(){return N}}),Object.defineProperty(_e,"isElectron",{enumerable:!0,get:function(){return x}}),Object.defineProperty(_e,"isEmpty",{enumerable:!0,get:function(){return re}}),Object.defineProperty(_e,"isIE",{enumerable:!0,get:function(){return I}}),Object.defineProperty(_e,"isIndexedDBAvailable",{enumerable:!0,get:function(){return F}}),Object.defineProperty(_e,"isMobileCordova",{enumerable:!0,get:function(){return C}}),Object.defineProperty(_e,"isNode",{enumerable:!0,get:function(){return D}}),Object.defineProperty(_e,"isNodeSdk",{enumerable:!0,get:function(){return L}}),Object.defineProperty(_e,"isReactNative",{enumerable:!0,get:function(){return B}}),Object.defineProperty(_e,"isSafari",{enumerable:!0,get:function(){return R}}),Object.defineProperty(_e,"isSafariOrWebkit",{enumerable:!0,get:function(){return U}}),Object.defineProperty(_e,"isUWP",{enumerable:!0,get:function(){return W}}),Object.defineProperty(_e,"isValidFormat",{enumerable:!0,get:function(){return Y}}),Object.defineProperty(_e,"isValidTimestamp",{enumerable:!0,get:function(){return Q}}),Object.defineProperty(_e,"isWebWorker",{enumerable:!0,get:function(){return k}}),Object.defineProperty(_e,"issuedAtTime",{enumerable:!0,get:function(){return X}}),Object.defineProperty(_e,"jsonEval",{enumerable:!0,get:function(){return G}}),Object.defineProperty(_e,"map",{enumerable:!0,get:function(){return ne}}),Object.defineProperty(_e,"ordinal",{enumerable:!0,get:function(){return De}}),Object.defineProperty(_e,"pingServer",{enumerable:!0,get:function(){return Me}}),Object.defineProperty(_e,"promiseWithTimeout",{enumerable:!0,get:function(){return se}}),Object.defineProperty(_e,"querystring",{enumerable:!0,get:function(){return ce}}),Object.defineProperty(_e,"querystringDecode",{enumerable:!0,get:function(){return ue}}),Object.defineProperty(_e,"safeGet",{enumerable:!0,get:function(){return te}}),Object.defineProperty(_e,"stringLength",{enumerable:!0,get:function(){return Se}}),Object.defineProperty(_e,"stringToByteArray",{enumerable:!0,get:function(){return Ee}}),Object.defineProperty(_e,"stringify",{enumerable:!0,get:function(){return q}}),Object.defineProperty(_e,"validateArgCount",{enumerable:!0,get:function(){return ge}}),Object.defineProperty(_e,"validateCallback",{enumerable:!0,get:function(){return Oe}}),Object.defineProperty(_e,"validateContextObject",{enumerable:!0,get:function(){return je}}),Object.defineProperty(_e,"validateIndexedDBOpenable",{enumerable:!0,get:function(){return V}}),Object.defineProperty(_e,"validateNamespace",{enumerable:!0,get:function(){return me}});var e=r(_d[0]);
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const t={NODE_CLIENT:!1,NODE_ADMIN:!1,SDK_VERSION:'${JSCORE_VERSION}'},n=function(e,t){if(!e)throw o(t)},o=function(e){return new Error('Firebase Database ('+t.SDK_VERSION+') INTERNAL ASSERT FAILED: '+e)},i=function(e){const t=[];let n=0;for(let o=0;o<e.length;o++){let i=e.charCodeAt(o);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=63&i|128):55296==(64512&i)&&o+1<e.length&&56320==(64512&e.charCodeAt(o+1))?(i=65536+((1023&i)<<10)+(1023&e.charCodeAt(++o)),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=63&i|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=63&i|128)}return t},s=function(e){const t=[];let n=0,o=0;for(;n<e.length;){const i=e[n++];if(i<128)t[o++]=String.fromCharCode(i);else if(i>191&&i<224){const s=e[n++];t[o++]=String.fromCharCode((31&i)<<6|63&s)}else if(i>239&&i<365){const s=((7&i)<<18|(63&e[n++])<<12|(63&e[n++])<<6|63&e[n++])-65536;t[o++]=String.fromCharCode(55296+(s>>10)),t[o++]=String.fromCharCode(56320+(1023&s))}else{const s=e[n++],c=e[n++];t[o++]=String.fromCharCode((15&i)<<12|(63&s)<<6|63&c)}}return t.join('')},c={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+'+/='},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+'-_.'},HAS_NATIVE_SUPPORT:'function'==typeof atob,encodeByteArray(e,t){if(!Array.isArray(e))throw Error('encodeByteArray takes an array as a parameter');this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,o=[];for(let t=0;t<e.length;t+=3){const i=e[t],s=t+1<e.length,c=s?e[t+1]:0,u=t+2<e.length,a=u?e[t+2]:0,f=i>>2,l=(3&i)<<4|c>>4;let h=(15&c)<<2|a>>6,d=63&a;u||(d=64,s||(h=64)),o.push(n[f],n[l],n[h],n[d])}return o.join('')},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(i(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):s(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,o=[];for(let t=0;t<e.length;){const i=n[e.charAt(t++)],s=t<e.length?n[e.charAt(t)]:0;++t;const c=t<e.length?n[e.charAt(t)]:64;++t;const a=t<e.length?n[e.charAt(t)]:64;if(++t,null==i||null==s||null==c||null==a)throw new u;const f=i<<2|s>>4;if(o.push(f),64!==c){const e=s<<4&240|c>>2;if(o.push(e),64!==a){const e=c<<6&192|a;o.push(e)}}}return o},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class u extends Error{constructor(){super(...arguments),this.name='DecodeBase64StringError'}}const a=function(e){const t=i(e);return c.encodeByteArray(t,!0)},f=function(e){return a(e).replace(/\./g,'')},l=function(e){try{return c.decodeString(e,!0)}catch(e){console.error('base64Decode failed: ',e)}return null};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function h(e){return d(void 0,e)}function d(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:return new Date(t.getTime());case Object:void 0===e&&(e={});break;case Array:e=[];break;default:return t}for(const n in t)t.hasOwnProperty(n)&&b(n)&&(e[n]=d(e[n],t[n]));return e}function b(e){return'__proto__'!==e}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function p(){if('undefined'!=typeof self)return self;if('undefined'!=typeof window)return window;if(void 0!==g)return g;throw new Error('Unable to locate global object.')}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const y=()=>{if('undefined'==typeof process||void 0===process.env)return;const e=process.env.__FIREBASE_DEFAULTS__;return e?JSON.parse(e):void 0},O=()=>{if('undefined'==typeof document)return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch(e){return}const t=e&&l(e[1]);return t&&JSON.parse(t)},_=()=>{try{return(0,e.getDefaultsFromPostinstall)()||p().__FIREBASE_DEFAULTS__||y()||O()}catch(e){return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`)}},j=e=>_()?.emulatorHosts?.[e],E=e=>{const t=j(e);if(!t)return;const n=t.lastIndexOf(':');if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const o=parseInt(t.substring(n+1),10);return'['===t[0]?[t.substring(1,n-1),o]:[t.substring(0,n),o]},S=()=>_()?.config,P=e=>_()?.[`_${e}`];
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class v{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),'function'==typeof e&&(this.promise.catch(()=>{}),1===e.length?e(t):e(t,n))}}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function A(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n=t||'demo-project',o=e.iat||0,i=e.sub||e.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const s={iss:`https://securetoken.google.com/${n}`,aud:n,iat:o,exp:o+3600,auth_time:o,sub:i,user_id:i,firebase:{sign_in_provider:'custom',identities:{}},...e};return[f(JSON.stringify({alg:'none',type:'JWT'})),f(JSON.stringify(s)),''].join('.')}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function w(){return'undefined'!=typeof navigator&&'string'==typeof navigator.userAgent?navigator.userAgent:''}function C(){return'undefined'!=typeof window&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(w())}function D(){const e=_()?.forceEnvironment;if('node'===e)return!0;if('browser'===e)return!1;try{return'[object process]'===Object.prototype.toString.call(g.process)}catch(e){return!1}}function T(){return'undefined'!=typeof window||k()}function k(){return'undefined'!=typeof WorkerGlobalScope&&'undefined'!=typeof self&&self instanceof WorkerGlobalScope}function N(){return'undefined'!=typeof navigator&&'Cloudflare-Workers'===navigator.userAgent}function M(){const e='object'==typeof chrome?chrome.runtime:'object'==typeof browser?browser.runtime:void 0;return'object'==typeof e&&void 0!==e.id}function B(){return'object'==typeof navigator&&'ReactNative'===navigator.product}function x(){return w().indexOf('Electron/')>=0}function I(){const e=w();return e.indexOf('MSIE ')>=0||e.indexOf('Trident/')>=0}function W(){return w().indexOf('MSAppHost/')>=0}function L(){return!0===t.NODE_CLIENT||!0===t.NODE_ADMIN}function R(){return!D()&&!!navigator.userAgent&&navigator.userAgent.includes('Safari')&&!navigator.userAgent.includes('Chrome')}function U(){return!D()&&!!navigator.userAgent&&(navigator.userAgent.includes('Safari')||navigator.userAgent.includes('WebKit'))&&!navigator.userAgent.includes('Chrome')}function F(){try{return'object'==typeof indexedDB}catch(e){return!1}}function V(){return new Promise((e,t)=>{try{let n=!0;const o='validate-browser-context-for-indexeddb-analytics-module',i=self.indexedDB.open(o);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(o),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{t(i.error?.message||'')}}catch(e){t(e)}})}function $(){return!('undefined'==typeof navigator||!navigator.cookieEnabled)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class z extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name="FirebaseError",Object.setPrototypeOf(this,z.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,H.prototype.create)}}class H{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},o=`${this.service}/${e}`,i=this.errors[e],s=i?J(i,n):'Error',c=`${this.serviceName}: ${s} (${o}).`;return new z(o,c,n)}}function J(e,t){try{let n=0,o='';for(;n<e.length;){const i=e.indexOf('{$',n);if(-1===i){o+=e.substring(n);break}const s=e.indexOf('}',i+2);if(-1===s){o+=e.substring(n);break}const c=e.substring(i+2,s),u=t[c];o+=e.substring(n,i)+(null!=u?String(u):`<${c}?>`),n=s+1}return o}catch(t){return e}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function G(e){return JSON.parse(e)}function q(e){return JSON.stringify(e)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const K=function(e){let t={},n={},o={},i='';try{const s=e.split('.');t=G(l(s[0])||''),n=G(l(s[1])||''),i=s[2],o=n.d||{},delete n.d}catch(e){}return{header:t,claims:n,data:o,signature:i}},Q=function(e){const t=K(e).claims,n=Math.floor((new Date).getTime()/1e3);let o=0,i=0;return'object'==typeof t&&(t.hasOwnProperty('nbf')?o=t.nbf:t.hasOwnProperty('iat')&&(o=t.iat),i=t.hasOwnProperty('exp')?t.exp:o+86400),!!n&&!!o&&!!i&&n>=o&&n<=i},X=function(e){const t=K(e).claims;return'object'==typeof t&&t.hasOwnProperty('iat')?t.iat:null},Y=function(e){const t=K(e).claims;return!!t&&'object'==typeof t&&t.hasOwnProperty('iat')},Z=function(e){const t=K(e).claims;return'object'==typeof t&&!0===t.admin};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function ee(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function te(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function re(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function ne(e,t,n){const o={};for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(o[i]=t.call(n,e[i],i,e));return o}function oe(e,t){if(e===t)return!0;const n=Object.keys(e),o=Object.keys(t);for(const i of n){if(!o.includes(i))return!1;const n=e[i],s=t[i];if(ie(n)&&ie(s)){if(!oe(n,s))return!1}else if(n!==s)return!1}for(const e of o)if(!n.includes(e))return!1;return!0}function ie(e){return null!==e&&'object'==typeof e}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function se(e,t=2e3){const n=new v;return setTimeout(()=>n.reject('timeout!'),t),e.then(n.resolve,n.reject),n.promise}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ce(e){const t=[];for(const[n,o]of Object.entries(e))Array.isArray(o)?o.forEach(e=>{t.push(encodeURIComponent(n)+'='+encodeURIComponent(e))}):t.push(encodeURIComponent(n)+'='+encodeURIComponent(o));return t.length?'&'+t.join('&'):''}function ue(e){const t={};return e.replace(/^\?/,'').split('&').forEach(e=>{if(e){const[n,o]=e.split('=');t[decodeURIComponent(n)]=decodeURIComponent(o)}}),t}function ae(e){const t=e.indexOf('?');if(!t)return'';const n=e.indexOf('#',t);return e.substring(t,n>0?n:void 0)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class fe{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=64,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const n=this.W_;if('string'==typeof e)for(let o=0;o<16;o++)n[o]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let o=0;o<16;o++)n[o]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let e=16;e<80;e++){const t=n[e-3]^n[e-8]^n[e-14]^n[e-16];n[e]=4294967295&(t<<1|t>>>31)}let o,i,s=this.chain_[0],c=this.chain_[1],u=this.chain_[2],a=this.chain_[3],f=this.chain_[4];for(let e=0;e<80;e++){e<40?e<20?(o=a^c&(u^a),i=1518500249):(o=c^u^a,i=1859775393):e<60?(o=c&u|a&(c|u),i=2400959708):(o=c^u^a,i=3395469782);const t=(s<<5|s>>>27)+o+f+i+n[e]&4294967295;f=a,a=u,u=4294967295&(c<<30|c>>>2),c=s,s=t}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+c&4294967295,this.chain_[2]=this.chain_[2]+u&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+f&4294967295}update(e,t){if(null==e)return;void 0===t&&(t=e.length);const n=t-this.blockSize;let o=0;const i=this.buf_;let s=this.inbuf_;for(;o<t;){if(0===s)for(;o<=n;)this.compress_(e,o),o+=this.blockSize;if('string'==typeof e){for(;o<t;)if(i[s]=e.charCodeAt(o),++s,++o,s===this.blockSize){this.compress_(i),s=0;break}}else for(;o<t;)if(i[s]=e[o],++s,++o,s===this.blockSize){this.compress_(i),s=0;break}}this.inbuf_=s,this.total_+=t}digest(){const e=[];let t=8*this.total_;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let e=this.blockSize-1;e>=56;e--)this.buf_[e]=255&t,t/=256;this.compress_(this.buf_);let n=0;for(let t=0;t<5;t++)for(let o=24;o>=0;o-=8)e[n]=this.chain_[t]>>o&255,++n;return e}}function le(e,t){const n=new he(e,t);return n.subscribe.bind(n)}class he{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(e=>{this.error(e)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let o;if(void 0===e&&void 0===t&&void 0===n)throw new Error('Missing Observer.');o=be(e,['next','error','complete'])?e:{next:e,error:t,complete:n},void 0===o.next&&(o.next=pe),void 0===o.error&&(o.error=pe),void 0===o.complete&&(o.complete=pe);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch(e){}}),this.observers.push(o),i}unsubscribeOne(e){void 0!==this.observers&&void 0!==this.observers[e]&&(delete this.observers[e],this.observerCount-=1,0===this.observerCount&&void 0!==this.onNoObservers&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(void 0!==this.observers&&void 0!==this.observers[e])try{t(this.observers[e])}catch(e){'undefined'!=typeof console&&console.error&&console.error(e)}})}close(e){this.finalized||(this.finalized=!0,void 0!==e&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function de(e,t){return(...n)=>{Promise.resolve(!0).then(()=>{e(...n)}).catch(e=>{t&&t(e)})}}function be(e,t){if('object'!=typeof e||null===e)return!1;for(const n of t)if(n in e&&'function'==typeof e[n])return!0;return!1}function pe(){}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ge=function(e,t,n,o){let i;if(o<t?i='at least '+t:o>n&&(i=0===n?'none':'no more than '+n),i){throw new Error(e+' failed: Was called with '+o+(1===o?' argument.':' arguments.')+' Expects '+i+'.')}};function ye(e,t){return`${e} failed: ${t} argument `}function me(e,t,n){if((!n||t)&&'string'!=typeof t)throw new Error(ye(e,'namespace')+'must be a valid firebase namespace.')}function Oe(e,t,n,o){if((!o||n)&&'function'!=typeof n)throw new Error(ye(e,t)+'must be a valid function.')}function je(e,t,n,o){if((!o||n)&&('object'!=typeof n||null===n))throw new Error(ye(e,t)+'must be a valid context object.')}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Ee=function(e){const t=[];let o=0;for(let i=0;i<e.length;i++){let s=e.charCodeAt(i);if(s>=55296&&s<=56319){const t=s-55296;i++,n(i<e.length,'Surrogate pair missing trail surrogate.');s=65536+(t<<10)+(e.charCodeAt(i)-56320)}s<128?t[o++]=s:s<2048?(t[o++]=s>>6|192,t[o++]=63&s|128):s<65536?(t[o++]=s>>12|224,t[o++]=s>>6&63|128,t[o++]=63&s|128):(t[o++]=s>>18|240,t[o++]=s>>12&63|128,t[o++]=s>>6&63|128,t[o++]=63&s|128)}return t},Se=function(e){let t=0;for(let n=0;n<e.length;n++){const o=e.charCodeAt(n);o<128?t++:o<2048?t+=2:o>=55296&&o<=56319?(t+=4,n++):t+=3}return t},Pe=1e3,ve=2,Ae=144e5,we=.5;function Ce(e,t=Pe,n=ve){const o=t*Math.pow(n,e),i=Math.round(we*o*(Math.random()-.5)*2);return Math.min(Ae,o+i)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function De(e){return Number.isFinite(e)?e+Te(e):`${e}`}function Te(e){const t=(e=Math.abs(e))%100;if(t>=10&&t<=20)return'th';const n=e%10;return 1===n?'st':2===n?'nd':3===n?'rd':'th'}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ke(e){return e&&e._delegate?e._delegate:e}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ne(e){try{return(e.startsWith('http://')||e.startsWith('https://')?new URL(e).hostname:e).endsWith('.cloudworkstations.dev')}catch{return!1}}async function Me(e){return(await fetch(e,{credentials:'include'})).ok}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Be(e){const t=(new TextEncoder).encode(e),n=await crypto.subtle.digest('SHA-256',t);return Array.from(new Uint8Array(n)).map(e=>e.toString(16).padStart(2,'0')).join('')}},1386,[1387]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"getDefaultsFromPostinstall",{enumerable:!0,get:function(){return t}});const t=()=>{}},1387,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"LogLevel",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"Logger",{enumerable:!0,get:function(){return h}}),Object.defineProperty(e,"setLogLevel",{enumerable:!0,get:function(){return L}}),Object.defineProperty(e,"setUserLogHandler",{enumerable:!0,get:function(){return f}});
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const t=[];var n;!(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(n||(n={}));const o={debug:n.DEBUG,verbose:n.VERBOSE,info:n.INFO,warn:n.WARN,error:n.ERROR,silent:n.SILENT},l=n.INFO,s={[n.DEBUG]:'log',[n.VERBOSE]:'log',[n.INFO]:'info',[n.WARN]:'warn',[n.ERROR]:'error'},u=(t,n,...o)=>{if(n<t.logLevel)return;const l=(new Date).toISOString(),u=s[n];if(!u)throw new Error(`Attempted to log a message with an invalid logType (value: ${n})`);console[u](`[${l}]  ${t.name}:`,...o)};class h{constructor(n){this.name=n,this._logLevel=l,this._logHandler=u,this._userLogHandler=null,t.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in n))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel='string'==typeof t?o[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if('function'!=typeof t)throw new TypeError('Value assigned to `logHandler` must be a function');this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,n.DEBUG,...t),this._logHandler(this,n.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,n.VERBOSE,...t),this._logHandler(this,n.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,n.INFO,...t),this._logHandler(this,n.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,n.WARN,...t),this._logHandler(this,n.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,n.ERROR,...t),this._logHandler(this,n.ERROR,...t)}}function L(n){t.forEach(t=>{t.setLogLevel(n)})}function f(l,s){for(const u of t){let t=null;s&&s.level&&(t=o[s.level]),u.userLogHandler=null===l?null:(o,s,...u)=>{const h=u.map(t=>{if(null==t)return null;if('string'==typeof t)return t;if('number'==typeof t||'boolean'==typeof t)return t.toString();if(t instanceof Error)return t.message;try{return JSON.stringify(t)}catch(t){return null}}).filter(t=>t).join(' ');s>=(t??o.logLevel)&&l({level:n[s].toLowerCase(),message:h,args:u,type:o.name})}}}},1388,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"unwrap",{enumerable:!0,get:function(){return n.u}}),Object.defineProperty(e,"wrap",{enumerable:!0,get:function(){return n.w}}),Object.defineProperty(e,"deleteDB",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"openDB",{enumerable:!0,get:function(){return t}});var n=r(d[0]);function t(t,o,{blocked:s,upgrade:c,blocking:u,terminated:l}={}){const f=indexedDB.open(t,o),b=(0,n.w)(f);return c&&f.addEventListener('upgradeneeded',t=>{c((0,n.w)(f.result),t.oldVersion,t.newVersion,(0,n.w)(f.transaction),t)}),s&&f.addEventListener('blocked',n=>s(n.oldVersion,n.newVersion,n)),b.then(n=>{l&&n.addEventListener('close',()=>l()),u&&n.addEventListener('versionchange',n=>u(n.oldVersion,n.newVersion,n))}).catch(()=>{}),b}function o(t,{blocked:o}={}){const s=indexedDB.deleteDatabase(t);return o&&s.addEventListener('blocked',n=>o(n.oldVersion,n)),(0,n.w)(s).then(()=>{})}const s=['get','getKey','getAll','getAllKeys','count'],c=['put','add','delete','clear'],u=new Map;function l(n,t){if(!(n instanceof IDBDatabase)||t in n||'string'!=typeof t)return;if(u.get(t))return u.get(t);const o=t.replace(/FromIndex$/,''),l=t!==o,f=c.includes(o);if(!(o in(l?IDBIndex:IDBObjectStore).prototype)||!f&&!s.includes(o))return;const b=async function(n,...t){const s=this.transaction(n,f?'readwrite':'readonly');let c=s.store;return l&&(c=c.index(t.shift())),(await Promise.all([c[o](...t),f&&s.done]))[0]};return u.set(t,b),b}(0,n.r)(n=>({...n,get:(t,o,s)=>l(t,o)||n.get(t,o,s),has:(t,o)=>!!l(t,o)||n.has(t,o)}))},1389,[1390]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"a",{enumerable:!0,get:function(){return p}}),Object.defineProperty(e,"i",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"r",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"u",{enumerable:!0,get:function(){return B}}),Object.defineProperty(e,"w",{enumerable:!0,get:function(){return I}});const t=(t,n)=>n.some(n=>t instanceof n);let n,o;const s=new WeakMap,c=new WeakMap,u=new WeakMap,f=new WeakMap,p=new WeakMap;function b(t){const n=new Promise((n,o)=>{const s=()=>{t.removeEventListener('success',c),t.removeEventListener('error',u)},c=()=>{n(I(t.result)),s()},u=()=>{o(t.error),s()};t.addEventListener('success',c),t.addEventListener('error',u)});return n.then(n=>{n instanceof IDBCursor&&s.set(n,t)}).catch(()=>{}),p.set(n,t),n}function v(t){if(c.has(t))return;const n=new Promise((n,o)=>{const s=()=>{t.removeEventListener('complete',c),t.removeEventListener('error',u),t.removeEventListener('abort',u)},c=()=>{n(),s()},u=()=>{o(t.error||new DOMException('AbortError','AbortError')),s()};t.addEventListener('complete',c),t.addEventListener('error',u),t.addEventListener('abort',u)});c.set(t,n)}let D={get(t,n,o){if(t instanceof IDBTransaction){if('done'===n)return c.get(t);if('objectStoreNames'===n)return t.objectStoreNames||u.get(t);if('store'===n)return o.objectStoreNames[1]?void 0:o.objectStore(o.objectStoreNames[0])}return I(t[n])},set:(t,n,o)=>(t[n]=o,!0),has:(t,n)=>t instanceof IDBTransaction&&('done'===n||'store'===n)||n in t};function l(t){D=t(D)}function y(c){return'function'==typeof c?(f=c)!==IDBDatabase.prototype.transaction||'objectStoreNames'in IDBTransaction.prototype?(o||(o=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])).includes(f)?function(...t){return f.apply(B(this),t),I(s.get(this))}:function(...t){return I(f.apply(B(this),t))}:function(t,...n){const o=f.call(B(this),t,...n);return u.set(o,t.sort?t.sort():[t]),I(o)}:(c instanceof IDBTransaction&&v(c),t(c,n||(n=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]))?new Proxy(c,D):c);var f}function I(t){if(t instanceof IDBRequest)return b(t);if(f.has(t))return f.get(t);const n=y(t);return n!==t&&(f.set(t,n),p.set(n,t)),n}const B=t=>p.get(t)},1390,[]);
__d(function(e,t,n,i,r,s,o){"use strict";Object.defineProperty(s,'__esModule',{value:!0}),Object.defineProperty(s,"DataSnapshot",{enumerable:!0,get:function(){return Ks}}),Object.defineProperty(s,"Database",{enumerable:!0,get:function(){return Ko}}),Object.defineProperty(s,"OnDisconnect",{enumerable:!0,get:function(){return Us}}),Object.defineProperty(s,"QueryConstraint",{enumerable:!0,get:function(){return fo}}),Object.defineProperty(s,"TransactionResult",{enumerable:!0,get:function(){return sa}}),Object.defineProperty(s,"_QueryImpl",{enumerable:!0,get:function(){return Bs}}),Object.defineProperty(s,"_QueryParams",{enumerable:!0,get:function(){return St}}),Object.defineProperty(s,"_ReferenceImpl",{enumerable:!0,get:function(){return Ys}}),Object.defineProperty(s,"_TEST_ACCESS_forceRestClient",{enumerable:!0,get:function(){return la}}),Object.defineProperty(s,"_TEST_ACCESS_hijackHash",{enumerable:!0,get:function(){return aa}}),Object.defineProperty(s,"_initStandalone",{enumerable:!0,get:function(){return ha}}),Object.defineProperty(s,"_repoManagerDatabaseFromApp",{enumerable:!0,get:function(){return Vo}}),Object.defineProperty(s,"_setSDKVersion",{enumerable:!0,get:function(){return _}}),Object.defineProperty(s,"_validatePathString",{enumerable:!0,get:function(){return Ur}}),Object.defineProperty(s,"_validateWritablePath",{enumerable:!0,get:function(){return Vr}}),Object.defineProperty(s,"child",{enumerable:!0,get:function(){return $s}}),Object.defineProperty(s,"connectDatabaseEmulator",{enumerable:!0,get:function(){return Jo}}),Object.defineProperty(s,"enableLogging",{enumerable:!0,get:function(){return ta}}),Object.defineProperty(s,"endAt",{enumerable:!0,get:function(){return go}}),Object.defineProperty(s,"endBefore",{enumerable:!0,get:function(){return vo}}),Object.defineProperty(s,"equalTo",{enumerable:!0,get:function(){return Fo}}),Object.defineProperty(s,"forceLongPolling",{enumerable:!0,get:function(){return $o}}),Object.defineProperty(s,"forceWebSockets",{enumerable:!0,get:function(){return Go}}),Object.defineProperty(s,"get",{enumerable:!0,get:function(){return ro}}),Object.defineProperty(s,"getDatabase",{enumerable:!0,get:function(){return Xo}}),Object.defineProperty(s,"goOffline",{enumerable:!0,get:function(){return Zo}}),Object.defineProperty(s,"goOnline",{enumerable:!0,get:function(){return ea}}),Object.defineProperty(s,"increment",{enumerable:!0,get:function(){return ra}}),Object.defineProperty(s,"limitToFirst",{enumerable:!0,get:function(){return ko}}),Object.defineProperty(s,"limitToLast",{enumerable:!0,get:function(){return Eo}}),Object.defineProperty(s,"off",{enumerable:!0,get:function(){return _o}}),Object.defineProperty(s,"onChildAdded",{enumerable:!0,get:function(){return ho}}),Object.defineProperty(s,"onChildChanged",{enumerable:!0,get:function(){return co}}),Object.defineProperty(s,"onChildMoved",{enumerable:!0,get:function(){return uo}}),Object.defineProperty(s,"onChildRemoved",{enumerable:!0,get:function(){return po}}),Object.defineProperty(s,"onDisconnect",{enumerable:!0,get:function(){return Xs}}),Object.defineProperty(s,"onValue",{enumerable:!0,get:function(){return lo}}),Object.defineProperty(s,"orderByChild",{enumerable:!0,get:function(){return No}}),Object.defineProperty(s,"orderByKey",{enumerable:!0,get:function(){return Ro}}),Object.defineProperty(s,"orderByPriority",{enumerable:!0,get:function(){return Oo}}),Object.defineProperty(s,"orderByValue",{enumerable:!0,get:function(){return Mo}}),Object.defineProperty(s,"push",{enumerable:!0,get:function(){return Js}}),Object.defineProperty(s,"query",{enumerable:!0,get:function(){return Lo}}),Object.defineProperty(s,"ref",{enumerable:!0,get:function(){return Qs}}),Object.defineProperty(s,"refFromURL",{enumerable:!0,get:function(){return Gs}}),Object.defineProperty(s,"remove",{enumerable:!0,get:function(){return Zs}}),Object.defineProperty(s,"runTransaction",{enumerable:!0,get:function(){return oa}}),Object.defineProperty(s,"serverTimestamp",{enumerable:!0,get:function(){return ia}}),Object.defineProperty(s,"set",{enumerable:!0,get:function(){return eo}}),Object.defineProperty(s,"setPriority",{enumerable:!0,get:function(){return to}}),Object.defineProperty(s,"setWithPriority",{enumerable:!0,get:function(){return no}}),Object.defineProperty(s,"startAfter",{enumerable:!0,get:function(){return To}}),Object.defineProperty(s,"startAt",{enumerable:!0,get:function(){return wo}}),Object.defineProperty(s,"update",{enumerable:!0,get:function(){return io}});var a=t(o[0]),l=t(o[1]),h=t(o[2]),c=t(o[3]);const u="@firebase/database",d="1.1.6";
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
let p='';function _(e){p=e}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class f{constructor(e){this.domStorage_=e,this.prefix_='firebase:'}set(e,t){null==t?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),(0,h.stringify)(t))}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return null==t?null:(0,h.jsonEval)(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class m{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){null==t?delete this.cache_[e]:this.cache_[e]=t}get(e){return(0,h.contains)(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const g=function(e){try{if('undefined'!=typeof window&&void 0!==window[e]){const t=window[e];return t.setItem('firebase:sentinel','cache'),t.removeItem('firebase:sentinel'),new f(t)}}catch(e){}return new m},y=g('localStorage'),v=g('sessionStorage'),C=new c.Logger('@firebase/database'),w=(function(){let e=1;return function(){return e++}})(),b=function(e){const t=(0,h.stringToByteArray)(e),n=new h.Sha1;n.update(t);const i=n.digest();return h.base64.encodeByteArray(i)},T=function(...e){let t='';for(let n=0;n<e.length;n++){const i=e[n];Array.isArray(i)||i&&'object'==typeof i&&'number'==typeof i.length?t+=T.apply(null,i):t+='object'==typeof i?(0,h.stringify)(i):i,t+=' '}return t};let I=null,k=!0;const P=function(e,t){(0,h.assert)(!t||!0===e||!1===e,"Can't turn on custom loggers persistently."),!0===e?(C.logLevel=c.LogLevel.VERBOSE,I=C.log.bind(C),t&&v.set('logging_enabled',!0)):'function'==typeof e?I=e:(I=null,v.remove('logging_enabled'))},E=function(...e){if(!0===k&&(k=!1,null===I&&!0===v.get('logging_enabled')&&P(!0)),I){const t=T.apply(null,e);I(t)}},S=function(e){return function(...t){E(e,...t)}},N=function(...e){const t='FIREBASE INTERNAL ERROR: '+T(...e);C.error(t)},x=function(...e){const t=`FIREBASE FATAL ERROR: ${T(...e)}`;throw C.error(t),new Error(t)},R=function(...e){const t='FIREBASE WARNING: '+T(...e);C.warn(t)},D=function(e){return'number'==typeof e&&(e!=e||e===Number.POSITIVE_INFINITY||e===Number.NEGATIVE_INFINITY)},O=function(e){if((0,h.isNodeSdk)()||'complete'===document.readyState)e();else{let t=!1;const n=function(){document.body?t||(t=!0,e()):setTimeout(n,Math.floor(10))};document.addEventListener?(document.addEventListener('DOMContentLoaded',n,!1),window.addEventListener('load',n,!1)):document.attachEvent&&(document.attachEvent('onreadystatechange',()=>{'complete'===document.readyState&&n()}),window.attachEvent('onload',n))}},A='[MIN_NAME]',M='[MAX_NAME]',q=function(e,t){if(e===t)return 0;if(e===A||t===M)return-1;if(t===A||e===M)return 1;{const n=z(e),i=z(t);return null!==n?null!==i?n-i===0?e.length-t.length:n-i:-1:null!==i?1:e<t?-1:1}},F=function(e,t){return e===t?0:e<t?-1:1},L=function(e,t){if(t&&e in t)return t[e];throw new Error('Missing required key ('+e+') in object: '+(0,h.stringify)(t))},W=function(e){if('object'!=typeof e||null===e)return(0,h.stringify)(e);const t=[];for(const n in e)t.push(n);t.sort();let n='{';for(let i=0;i<t.length;i++)0!==i&&(n+=','),n+=(0,h.stringify)(t[i]),n+=':',n+=W(e[t[i]]);return n+='}',n},j=function(e,t){const n=e.length;if(n<=t)return[e];const i=[];for(let r=0;r<n;r+=t)r+t>n?i.push(e.substring(r,n)):i.push(e.substring(r,r+t));return i};function U(e,t){for(const n in e)e.hasOwnProperty(n)&&t(n,e[n])}const B=function(e){(0,h.assert)(!D(e),'Invalid JSON number');let t,n,i,r,s;0===e?(n=0,i=0,t=1/e==-1/0?1:0):(t=e<0,(e=Math.abs(e))>=Math.pow(2,-1022)?(r=Math.min(Math.floor(Math.log(e)/Math.LN2),1023),n=r+1023,i=Math.round(e*Math.pow(2,52-r)-Math.pow(2,52))):(n=0,i=Math.round(e/Math.pow(2,-1074))));const o=[];for(s=52;s;s-=1)o.push(i%2?1:0),i=Math.floor(i/2);for(s=11;s;s-=1)o.push(n%2?1:0),n=Math.floor(n/2);o.push(t?1:0),o.reverse();const a=o.join('');let l='';for(s=0;s<64;s+=8){let e=parseInt(a.substr(s,8),2).toString(16);1===e.length&&(e='0'+e),l+=e}return l.toLowerCase()};function V(e,t){let n='Unknown Error';'too_big'===e?n="The data requested exceeds the maximum size that can be accessed with a single request.":'permission_denied'===e?n="Client doesn't have permission to access the desired data.":'unavailable'===e&&(n='The service is unavailable');const i=new Error(e+' at '+t._path.toString()+': '+n);return i.code=e.toUpperCase(),i}const H=new RegExp('^-?(0*)\\d{1,10}$'),z=function(e){if(H.test(e)){const t=Number(e);if(t>=-2147483648&&t<=2147483647)return t}return null},Y=function(e){try{e()}catch(e){setTimeout(()=>{const t=e.stack||'';throw R('Exception was thrown by user callback.',t),e},Math.floor(0))}},K=function(e,t){const n=setTimeout(e,t);return'number'==typeof n&&'undefined'!=typeof Deno&&Deno.unrefTimer?Deno.unrefTimer(n):'object'==typeof n&&n.unref&&n.unref(),n};
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Q{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,(0,a._isFirebaseServerApp)(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t?.getImmediate({optional:!0}),this.appCheck||t?.get().then(e=>this.appCheck=e)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error('Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.');return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,n)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,n):t(null)},0)})}addTokenChangeListener(e){this.appCheckProvider?.get().then(t=>t.addTokenListener(e))}notifyForInvalidToken(){R(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class G{constructor(e,t,n){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=n,this.auth_=null,this.auth_=n.getImmediate({optional:!0}),this.auth_||n.onInit(e=>this.auth_=e)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(e=>e&&'auth/token-not-initialized'===e.code?(E('Got auth/token-not-initialized error.  Treating as null token.'),null):Promise.reject(e)):new Promise((t,n)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,n):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+"\" are invalid. This usually indicates your app was not initialized correctly. ";'credential'in this.firebaseOptions_?e+="Make sure the \"credential\" property provided to initializeApp() is authorized to access the specified \"databaseURL\" and is from the correct project.":'serviceAccount'in this.firebaseOptions_?e+="Make sure the \"serviceAccount\" property provided to initializeApp() is authorized to access the specified \"databaseURL\" and is from the correct project.":e+="Make sure the \"apiKey\" and \"databaseURL\" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.",R(e)}}class ${constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}$.OWNER='owner';
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const X='5',J=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Z='ac',ee='websocket',te='long_polling';
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class ne{constructor(e,t,n,i,r=!1,s="",o=!1,a=!1,l=null){this.secure=t,this.namespace=n,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=s,this.includeNamespaceInQueryParams=o,this.isUsingEmulator=a,this.emulatorOptions=l,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf('.')+1),this.internalHost=y.get('host:'+e)||this._host}isCacheableHost(){return's-'===this.internalHost.substr(0,2)}isCustomHost(){return'firebaseio.com'!==this._domain&&'firebaseio-demo.com'!==this._domain}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&y.set('host:'+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+='<'+this.persistenceKey+'>'),e}toURLString(){const e=this.secure?'https://':'http://',t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:'';return`${e}${this.host}/${t}`}}function ie(e){return e.host!==e.internalHost||e.isCustomHost()||e.includeNamespaceInQueryParams}function re(e,t,n){let i;if((0,h.assert)('string'==typeof t,'typeof type must == string'),(0,h.assert)('object'==typeof n,'typeof params must == object'),t===ee)i=(e.secure?'wss://':'ws://')+e.internalHost+'/.ws?';else{if(t!==te)throw new Error('Unknown connection type: '+t);i=(e.secure?'https://':'http://')+e.internalHost+'/.lp?'}ie(e)&&(n.ns=e.namespace);const r=[];return U(n,(e,t)=>{r.push(e+'='+t)}),i+r.join('&')}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class se{constructor(){this.counters_={}}incrementCounter(e,t=1){(0,h.contains)(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return(0,h.deepCopy)(this.counters_)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const oe={},ae={};function le(e){const t=e.toString();return oe[t]||(oe[t]=new se),oe[t]}function he(e,t){const n=e.toString();return ae[n]||(ae[n]=t()),ae[n]}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ce{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const e=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let t=0;t<e.length;++t)e[t]&&Y(()=>{this.onMessage_(e[t])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ue='start';class de{constructor(e,t,n,i,r,s,o){this.connId=e,this.repoInfo=t,this.applicationId=n,this.appCheckToken=i,this.authToken=r,this.transportSessionId=s,this.lastSessionId=o,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=S(e),this.stats_=le(t),this.urlFn=e=>(this.appCheckToken&&(e[Z]=this.appCheckToken),re(t,te,e))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new ce(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_('Timed out trying to connect.'),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(3e4)),O(()=>{if(this.isClosed_)return;this.scriptTagHolder=new pe((...e)=>{const[t,n,i,r,s]=e;if(this.incrementIncomingBytes_(e),this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,t===ue)this.id=n,this.password=i;else{if("close"!==t)throw new Error('Unrecognized command received: '+t);n?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(n,()=>{this.onClosed_()})):this.onClosed_()}},(...e)=>{const[t,n]=e;this.incrementIncomingBytes_(e),this.myPacketOrderer.handleResponse(t,n)},()=>{this.onClosed_()},this.urlFn);const e={};e[ue]='t',e.ser=Math.floor(1e8*Math.random()),this.scriptTagHolder.uniqueCallbackIdentifier&&(e.cb=this.scriptTagHolder.uniqueCallbackIdentifier),e.v=X,this.transportSessionId&&(e.s=this.transportSessionId),this.lastSessionId&&(e.ls=this.lastSessionId),this.applicationId&&(e.p=this.applicationId),this.appCheckToken&&(e[Z]=this.appCheckToken),'undefined'!=typeof location&&location.hostname&&J.test(location.hostname)&&(e.r="f");const t=this.urlFn(e);this.log_('Connecting via long-poll to '+t),this.scriptTagHolder.addTag(t,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){de.forceAllow_=!0}static forceDisallow(){de.forceDisallow_=!0}static isAvailable(){return!(0,h.isNodeSdk)()&&(!!de.forceAllow_||!(de.forceDisallow_||'undefined'==typeof document||null==document.createElement||'object'==typeof window&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href)||'object'==typeof Windows&&'object'==typeof Windows.UI))}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_('Longpoll is closing itself'),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_('Longpoll is being closed.'),this.shutdown_())}send(e){const t=(0,h.stringify)(e);this.bytesSent+=t.length,this.stats_.incrementCounter('bytes_sent',t.length);const n=(0,h.base64Encode)(t),i=j(n,1840);for(let e=0;e<i.length;e++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[e]),this.curSegmentNum++}addDisconnectPingFrame(e,t){if((0,h.isNodeSdk)())return;this.myDisconnFrame=document.createElement('iframe');const n={dframe:'t'};n.id=e,n.pw=t,this.myDisconnFrame.src=this.urlFn(n),this.myDisconnFrame.style.display='none',document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const t=(0,h.stringify)(e).length;this.bytesReceived+=t,this.stats_.incrementCounter('bytes_received',t)}}class pe{constructor(e,t,n,i){if(this.onDisconnect=n,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(1e8*Math.random()),this.sendNewPolls=!0,(0,h.isNodeSdk)())this.commandCB=e,this.onMessageCB=t;else{this.uniqueCallbackIdentifier=w(),window["pLPCommand"+this.uniqueCallbackIdentifier]=e,window["pRTLPCB"+this.uniqueCallbackIdentifier]=t,this.myIFrame=pe.createIFrame_();let n='';if(this.myIFrame.src&&'javascript:'===this.myIFrame.src.substr(0,11)){n='<script>document.domain="'+document.domain+'";<\/script>'}const i='<html><body>'+n+'</body></html>';try{this.myIFrame.doc.open(),this.myIFrame.doc.write(i),this.myIFrame.doc.close()}catch(e){E('frame writing exception'),e.stack&&E(e.stack),E(e)}}}static createIFrame_(){const e=document.createElement('iframe');if(e.style.display='none',!document.body)throw'Document body has not initialized. Wait to initialize Firebase until after the document is ready.';document.body.appendChild(e);try{e.contentWindow.document||E('No IE domain setting required')}catch(t){const n=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+n+"';document.close();})())"}return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent='',setTimeout(()=>{null!==this.myIFrame&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e.id=this.myID,e.pw=this.myPW,e.ser=this.currentSerial;let t=this.urlFn(e),n='',i=0;for(;this.pendingSegs.length>0;){if(!(this.pendingSegs[0].d.length+30+n.length<=1870))break;{const e=this.pendingSegs.shift();n=n+"&seg"+i+'='+e.seg+"&ts"+i+'='+e.ts+"&d"+i+'='+e.d,i++}}return t+=n,this.addLongPollTag_(t,this.currentSerial),!0}return!1}enqueueSegment(e,t,n){this.pendingSegs.push({seg:e,ts:t,d:n}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);const n=()=>{this.outstandingRequests.delete(t),this.newRequest_()},i=setTimeout(n,Math.floor(25e3));this.addTag(e,()=>{clearTimeout(i),n()})}addTag(e,t){(0,h.isNodeSdk)()?this.doNodeLongPoll(e,t):setTimeout(()=>{try{if(!this.sendNewPolls)return;const n=this.myIFrame.doc.createElement('script');n.type='text/javascript',n.async=!0,n.src=e,n.onload=n.onreadystatechange=function(){const e=n.readyState;e&&'loaded'!==e&&'complete'!==e||(n.onload=n.onreadystatechange=null,n.parentNode&&n.parentNode.removeChild(n),t())},n.onerror=()=>{E('Long-poll script failed to load: '+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(n)}catch(e){}},Math.floor(1))}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let _e=null;'undefined'!=typeof MozWebSocket?_e=MozWebSocket:'undefined'!=typeof WebSocket&&(_e=WebSocket);class fe{constructor(e,t,n,i,r,s,o){this.connId=e,this.applicationId=n,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=S(this.connId),this.stats_=le(t),this.connURL=fe.connectionURL_(t,s,o,i,n),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,n,i,r){const s={};return s.v=X,!(0,h.isNodeSdk)()&&'undefined'!=typeof location&&location.hostname&&J.test(location.hostname)&&(s.r="f"),t&&(s.s=t),n&&(s.ls=n),i&&(s[Z]=i),r&&(s.p=r),re(e,ee,s)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_('Websocket connecting to '+this.connURL),this.everConnected_=!1,y.set('previous_websocket_failure',!0);try{let e;if((0,h.isNodeSdk)()){const t=this.nodeAdmin?'AdminNode':'Node';e={headers:{'User-Agent':`Firebase/${X}/${p}/${process.platform}/${t}`,'X-Firebase-GMPID':this.applicationId||''}},this.authToken&&(e.headers.Authorization=`Bearer ${this.authToken}`),this.appCheckToken&&(e.headers['X-Firebase-AppCheck']=this.appCheckToken);const n=process.env,i=0===this.connURL.indexOf('wss://')?n.HTTPS_PROXY||n.https_proxy:n.HTTP_PROXY||n.http_proxy;i&&(e.proxy={origin:i})}this.mySock=new _e(this.connURL,[],e)}catch(e){this.log_('Error instantiating WebSocket.');const t=e.message||e.data;return t&&this.log_(t),void this.onClosed_()}this.mySock.onopen=()=>{this.log_('Websocket connected.'),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_('Websocket connection was disconnected.'),this.mySock=null,this.onClosed_()},this.mySock.onmessage=e=>{this.handleIncomingFrame(e)},this.mySock.onerror=e=>{this.log_('WebSocket error.  Closing connection.');const t=e.message||e.data;t&&this.log_(t),this.onClosed_()}}start(){}static forceDisallow(){fe.forceDisallow_=!0}static isAvailable(){let e=!1;if('undefined'!=typeof navigator&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,n=navigator.userAgent.match(t);n&&n.length>1&&parseFloat(n[1])<4.4&&(e=!0)}return!e&&null!==_e&&!fe.forceDisallow_}static previouslyFailed(){return y.isInMemoryStorage||!0===y.get('previous_websocket_failure')}markConnectionHealthy(){y.remove('previous_websocket_failure')}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const e=this.frames.join('');this.frames=null;const t=(0,h.jsonEval)(e);this.onMessage(t)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if((0,h.assert)(null===this.frames,'We already have a frame buffer'),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(null===this.mySock)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter('bytes_received',t.length),this.resetKeepAlive(),null!==this.frames)this.appendFrame_(t);else{const e=this.extractFrameCount_(t);null!==e&&this.appendFrame_(e)}}send(e){this.resetKeepAlive();const t=(0,h.stringify)(e);this.bytesSent+=t.length,this.stats_.incrementCounter('bytes_sent',t.length);const n=j(t,16384);n.length>1&&this.sendString_(String(n.length));for(let e=0;e<n.length;e++)this.sendString_(n[e])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_('WebSocket is closing itself'),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_('WebSocket is being closed'),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_('0'),this.resetKeepAlive()},Math.floor(45e3))}sendString_(e){try{this.mySock.send(e)}catch(e){this.log_('Exception thrown from WebSocket.send():',e.message||e.data,'Closing connection.'),setTimeout(this.onClosed_.bind(this),0)}}}fe.responsesRequiredToBeHealthy=2,fe.healthyTimeout=3e4;
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class me{static get ALL_TRANSPORTS(){return[de,fe]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const t=fe&&fe.isAvailable();let n=t&&!fe.previouslyFailed();if(e.webSocketOnly&&(t||R("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),n=!0),n)this.transports_=[fe];else{const e=this.transports_=[];for(const t of me.ALL_TRANSPORTS)t&&t.isAvailable()&&e.push(t);me.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error('No transports available')}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}me.globalTransportInitialized_=!1;class ge{constructor(e,t,n,i,r,s,o,a,l,h){this.id=e,this.repoInfo_=t,this.applicationId_=n,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=s,this.onReady_=o,this.onDisconnect_=a,this.onKill_=l,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=S('c:'+this.id+':'),this.transportManager_=new me(t),this.log_('Connection created'),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),n=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,n)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=K(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>102400?(this.log_('Connection exceeded healthy timeout but has received '+this.conn_.bytesReceived+' bytes.  Marking connection healthy.'),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>10240?this.log_('Connection exceeded healthy timeout but has sent '+this.conn_.bytesSent+' bytes.  Leaving connection alive.'):(this.log_('Closing unhealthy connection after timeout.'),this.close()))},Math.floor(i)))}nextTransportId_(){return'c:'+this.id+':'+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_('Secondary connection lost.'),this.onSecondaryConnectionLost_()):this.log_('closing an old connection')}}connReceiver_(e){return t=>{2!==this.state_&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_('message on old connection'))}}sendRequest(e){const t={t:'d',d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_('cleaning up and promoting a connection: '+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if("t"in e){const t=e.t;"a"===t?this.upgradeIfSecondaryHealthy_():"r"===t?(this.log_('Got a reset on secondary, closing it'),this.secondaryConn_.close(),this.tx_!==this.secondaryConn_&&this.rx_!==this.secondaryConn_||this.close()):"o"===t&&(this.log_('got pong on secondary.'),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const t=L('t',e),n=L('d',e);if('c'===t)this.onSecondaryControl_(n);else{if('d'!==t)throw new Error('Unknown protocol layer: '+t);this.pendingDataMessages.push(n)}}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_('Secondary connection is healthy.'),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_('sending ping on secondary.'),this.secondaryConn_.send({t:'c',d:{t:"p",d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_('sending client ack on secondary'),this.secondaryConn_.send({t:'c',d:{t:"a",d:{}}}),this.log_('Ending transmission on primary'),this.conn_.send({t:'c',d:{t:"n",d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const t=L('t',e),n=L('d',e);'c'===t?this.onControl_(n):'d'===t&&this.onDataMessage_(n)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_('Primary connection is healthy.'),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const t=L("t",e);if("d"in e){const n=e.d;if("h"===t){const e={...n};this.repoInfo_.isUsingEmulator&&(e.h=this.repoInfo_.host),this.onHandshake_(e)}else if("n"===t){this.log_('recvd end transmission on primary'),this.rx_=this.secondaryConn_;for(let e=0;e<this.pendingDataMessages.length;++e)this.onDataMessage_(this.pendingDataMessages[e]);this.pendingDataMessages=[],this.tryCleanupConnection()}else"s"===t?this.onConnectionShutdown_(n):"r"===t?this.onReset_(n):"e"===t?N('Server Error: '+n):"o"===t?(this.log_('got pong on primary.'),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):N('Unknown control packet command: '+t)}}onHandshake_(e){const t=e.ts,n=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,0===this.state_&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),X!==n&&R('Protocol version mismatch detected'),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),n=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,n),K(()=>{this.secondaryConn_&&(this.log_('Timed out trying to upgrade.'),this.secondaryConn_.close())},Math.floor(6e4))}onReset_(e){this.log_('Reset packet received.  New host: '+e),this.repoInfo_.host=e,1===this.state_?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_('Realtime connection established.'),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),0===this.primaryResponsesRequired_?(this.log_('Primary connection is healthy.'),this.isHealthy_=!0):K(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(5e3))}sendPingOnPrimaryIfNecessary_(){this.isHealthy_||1!==this.state_||(this.log_('sending ping on primary.'),this.sendData_({t:'c',d:{t:"p",d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,this.tx_!==e&&this.rx_!==e||this.close()}onConnectionLost_(e){this.conn_=null,e||0!==this.state_?1===this.state_&&this.log_('Realtime connection lost.'):(this.log_('Realtime connection failed.'),this.repoInfo_.isCacheableHost()&&(y.remove('host:'+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)),this.close()}onConnectionShutdown_(e){this.log_('Connection shutdown command received. Shutting down...'),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(1!==this.state_)throw'Connection is not connected';this.tx_.send(e)}close(){2!==this.state_&&(this.log_('Closing realtime connection.'),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_('Shutting down all connections'),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ye{put(e,t,n,i){}merge(e,t,n,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,n){}onDisconnectMerge(e,t,n){}onDisconnectCancel(e,t){}reportStats(e){}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ve{constructor(e){this.allowedEvents_=e,this.listeners_={},(0,h.assert)(Array.isArray(e)&&e.length>0,'Requires a non-empty array')}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const n=[...this.listeners_[e]];for(let e=0;e<n.length;e++)n[e].callback.apply(n[e].context,t)}}on(e,t,n){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:n});const i=this.getInitialEvent(e);i&&t.apply(n,i)}off(e,t,n){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let e=0;e<i.length;e++)if(i[e].callback===t&&(!n||n===i[e].context))return void i.splice(e,1)}validateEventType_(e){(0,h.assert)(this.allowedEvents_.find(t=>t===e),'Unknown event: '+e)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ce extends ve{static getInstance(){return new Ce}constructor(){super(['online']),this.online_=!0,'undefined'==typeof window||void 0===window.addEventListener||(0,h.isMobileCordova)()||(window.addEventListener('online',()=>{this.online_||(this.online_=!0,this.trigger('online',!0))},!1),window.addEventListener('offline',()=>{this.online_&&(this.online_=!1,this.trigger('online',!1))},!1))}getInitialEvent(e){return(0,h.assert)('online'===e,'Unknown event type: '+e),[this.online_]}currentlyOnline(){return this.online_}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class we{constructor(e,t){if(void 0===t){this.pieces_=e.split('/');let t=0;for(let e=0;e<this.pieces_.length;e++)this.pieces_[e].length>0&&(this.pieces_[t]=this.pieces_[e],t++);this.pieces_.length=t,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e='';for(let t=this.pieceNum_;t<this.pieces_.length;t++)''!==this.pieces_[t]&&(e+='/'+this.pieces_[t]);return e||'/'}}function be(){return new we('')}function Te(e){return e.pieceNum_>=e.pieces_.length?null:e.pieces_[e.pieceNum_]}function Ie(e){return e.pieces_.length-e.pieceNum_}function ke(e){let t=e.pieceNum_;return t<e.pieces_.length&&t++,new we(e.pieces_,t)}function Pe(e){return e.pieceNum_<e.pieces_.length?e.pieces_[e.pieces_.length-1]:null}function Ee(e){let t='';for(let n=e.pieceNum_;n<e.pieces_.length;n++)''!==e.pieces_[n]&&(t+='/'+encodeURIComponent(String(e.pieces_[n])));return t||'/'}function Se(e,t=0){return e.pieces_.slice(e.pieceNum_+t)}function Ne(e){if(e.pieceNum_>=e.pieces_.length)return null;const t=[];for(let n=e.pieceNum_;n<e.pieces_.length-1;n++)t.push(e.pieces_[n]);return new we(t,0)}function xe(e,t){const n=[];for(let t=e.pieceNum_;t<e.pieces_.length;t++)n.push(e.pieces_[t]);if(t instanceof we)for(let e=t.pieceNum_;e<t.pieces_.length;e++)n.push(t.pieces_[e]);else{const e=t.split('/');for(let t=0;t<e.length;t++)e[t].length>0&&n.push(e[t])}return new we(n,0)}function Re(e){return e.pieceNum_>=e.pieces_.length}function De(e,t){const n=Te(e),i=Te(t);if(null===n)return t;if(n===i)return De(ke(e),ke(t));throw new Error('INTERNAL ERROR: innerPath ('+t+") is not within outerPath ("+e+')')}function Oe(e,t){const n=Se(e,0),i=Se(t,0);for(let e=0;e<n.length&&e<i.length;e++){const t=q(n[e],i[e]);if(0!==t)return t}return n.length===i.length?0:n.length<i.length?-1:1}function Ae(e,t){if(Ie(e)!==Ie(t))return!1;for(let n=e.pieceNum_,i=t.pieceNum_;n<=e.pieces_.length;n++,i++)if(e.pieces_[n]!==t.pieces_[i])return!1;return!0}function Me(e,t){let n=e.pieceNum_,i=t.pieceNum_;if(Ie(e)>Ie(t))return!1;for(;n<e.pieces_.length;){if(e.pieces_[n]!==t.pieces_[i])return!1;++n,++i}return!0}class qe{constructor(e,t){this.errorPrefix_=t,this.parts_=Se(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let e=0;e<this.parts_.length;e++)this.byteLength_+=(0,h.stringLength)(this.parts_[e]);We(this)}}function Fe(e,t){e.parts_.length>0&&(e.byteLength_+=1),e.parts_.push(t),e.byteLength_+=(0,h.stringLength)(t),We(e)}function Le(e){const t=e.parts_.pop();e.byteLength_-=(0,h.stringLength)(t),e.parts_.length>0&&(e.byteLength_-=1)}function We(e){if(e.byteLength_>768)throw new Error(e.errorPrefix_+"has a key path longer than 768 bytes ("+e.byteLength_+').');if(e.parts_.length>32)throw new Error(e.errorPrefix_+"path specified exceeds the maximum depth that can be written (32) or object contains a cycle "+je(e))}function je(e){return 0===e.parts_.length?'':"in property '"+e.parts_.join('.')+"'"}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ue extends ve{static getInstance(){return new Ue}constructor(){let e,t;super(['visible']),'undefined'!=typeof document&&void 0!==document.addEventListener&&(void 0!==document.hidden?(t='visibilitychange',e='hidden'):void 0!==document.mozHidden?(t='mozvisibilitychange',e='mozHidden'):void 0!==document.msHidden?(t='msvisibilitychange',e='msHidden'):void 0!==document.webkitHidden&&(t='webkitvisibilitychange',e='webkitHidden')),this.visible_=!0,t&&document.addEventListener(t,()=>{const t=!document[e];t!==this.visible_&&(this.visible_=t,this.trigger('visible',t))},!1)}getInitialEvent(e){return(0,h.assert)('visible'===e,'Unknown event type: '+e),[this.visible_]}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Be=1e3;class Ve extends ye{constructor(e,t,n,i,r,s,o,a){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=n,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=s,this.appCheckTokenProvider_=o,this.authOverride_=a,this.id=Ve.nextPersistentConnectionId_++,this.log_=S('p:'+this.id+':'),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Be,this.maxReconnectDelay_=3e5,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,a&&!(0,h.isNodeSdk)())throw new Error('Auth override specified in options, but not supported on non Node.js platforms');Ue.getInstance().on('visible',this.onVisible_,this),-1===e.host.indexOf('fblocal')&&Ce.getInstance().on('online',this.onOnline_,this)}sendRequest(e,t,n){const i=++this.requestNumber_,r={r:i,a:e,b:t};this.log_((0,h.stringify)(r)),(0,h.assert)(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),n&&(this.requestCBHash_[i]=n)}get(e){this.initConnection_();const t=new h.Deferred,n={action:'g',request:{p:e._path.toString(),q:e._queryObject},onComplete:e=>{const n=e.d;'ok'===e.s?t.resolve(n):t.reject(n)}};this.outstandingGets_.push(n),this.outstandingGetCount_++;const i=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(i),t.promise}listen(e,t,n,i){this.initConnection_();const r=e._queryIdentifier,s=e._path.toString();this.log_('Listen called for '+s+' '+r),this.listens.has(s)||this.listens.set(s,new Map),(0,h.assert)(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),'listen() called for non-default but complete query'),(0,h.assert)(!this.listens.get(s).has(r),"listen() called twice for same path/queryId.");const o={onComplete:i,hashFn:t,query:e,tag:n};this.listens.get(s).set(r,o),this.connected_&&this.sendListen_(o)}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest('g',t.request,n=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,0===this.outstandingGetCount_&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(n)})}sendListen_(e){const t=e.query,n=t._path.toString(),i=t._queryIdentifier;this.log_('Listen on '+n+' for '+i);const r={p:n};e.tag&&(r.q=t._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest('q',r,r=>{const s=r.d,o=r.s;Ve.warnOnListenWarnings_(s,t);(this.listens.get(n)&&this.listens.get(n).get(i))===e&&(this.log_('listen response',r),'ok'!==o&&this.removeListen_(n,i),e.onComplete&&e.onComplete(o,s))})}static warnOnListenWarnings_(e,t){if(e&&'object'==typeof e&&(0,h.contains)(e,'w')){const n=(0,h.safeGet)(e,'w');if(Array.isArray(n)&&~n.indexOf('no_index')){const e='".indexOn": "'+t._queryParams.getIndex().toString()+'"',n=t._path.toString();R(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${e} at ${n} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_('Auth token refreshed'),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest('unauth',{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&40===e.length||(0,h.isAdmin)(e))&&(this.log_('Admin auth credential detected.  Reducing max reconnect time.'),this.maxReconnectDelay_=3e4)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_('App check token refreshed'),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest('unappeck',{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=(0,h.isValidFormat)(e)?'auth':'gauth',n={cred:e};null===this.authOverride_?n.noauth=!0:'object'==typeof this.authOverride_&&(n.authvar=this.authOverride_),this.sendRequest(t,n,t=>{const n=t.s,i=t.d||'error';this.authToken_===e&&('ok'===n?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(n,i))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest('appcheck',{token:this.appCheckToken_},e=>{const t=e.s,n=e.d||'error';'ok'===t?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,n)})}unlisten(e,t){const n=e._path.toString(),i=e._queryIdentifier;this.log_('Unlisten called for '+n+' '+i),(0,h.assert)(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),'unlisten() called for non-default but complete query');this.removeListen_(n,i)&&this.connected_&&this.sendUnlisten_(n,i,e._queryObject,t)}sendUnlisten_(e,t,n,i){this.log_('Unlisten on '+e+' for '+t);const r={p:e};i&&(r.q=n,r.t=i),this.sendRequest('n',r)}onDisconnectPut(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_('o',e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:'o',data:t,onComplete:n})}onDisconnectMerge(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_('om',e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:'om',data:t,onComplete:n})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_('oc',e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:'oc',data:null,onComplete:t})}sendOnDisconnect_(e,t,n,i){const r={p:t,d:n};this.log_('onDisconnect '+e,r),this.sendRequest(e,r,e=>{i&&setTimeout(()=>{i(e.s,e.d)},Math.floor(0))})}put(e,t,n,i){this.putInternal('p',e,t,n,i)}merge(e,t,n,i){this.putInternal('m',e,t,n,i)}putInternal(e,t,n,i,r){this.initConnection_();const s={p:t,d:n};void 0!==r&&(s.h=r),this.outstandingPuts_.push({action:e,request:s,onComplete:i}),this.outstandingPutCount_++;const o=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(o):this.log_('Buffering put: '+t)}sendPut_(e){const t=this.outstandingPuts_[e].action,n=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,n,n=>{this.log_(t+' response',n),delete this.outstandingPuts_[e],this.outstandingPutCount_--,0===this.outstandingPutCount_&&(this.outstandingPuts_=[]),i&&i(n.s,n.d)})}reportStats(e){if(this.connected_){const t={c:e};this.log_('reportStats',t),this.sendRequest('s',t,e=>{if('ok'!==e.s){const t=e.d;this.log_('reportStats','Error sending stats: '+t)}})}}onDataMessage_(e){if('r'in e){this.log_('from server: '+(0,h.stringify)(e));const t=e.r,n=this.requestCBHash_[t];n&&(delete this.requestCBHash_[t],n(e.b))}else{if('error'in e)throw'A server-side error has occurred: '+e.error;'a'in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_('handleServerMessage',e,t),'d'===e?this.onDataUpdate_(t.p,t.d,!1,t.t):'m'===e?this.onDataUpdate_(t.p,t.d,!0,t.t):'c'===e?this.onListenRevoked_(t.p,t.q):'ac'===e?this.onAuthRevoked_(t.s,t.d):'apc'===e?this.onAppCheckRevoked_(t.s,t.d):'sd'===e?this.onSecurityDebugPacket_(t):N('Unrecognized action received from server: '+(0,h.stringify)(e)+'\nAre you using the latest client?')}onReady_(e,t){this.log_('connection ready'),this.connected_=!0,this.lastConnectionEstablishedTime_=(new Date).getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){(0,h.assert)(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_('Window became visible.  Reducing delay.'),this.reconnectDelay_=Be,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_('Browser went online.'),this.reconnectDelay_=Be,this.realtime_||this.scheduleConnect_(0)):(this.log_('Browser went offline.  Killing connection.'),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_('data client disconnected'),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){if(this.visible_){if(this.lastConnectionEstablishedTime_){(new Date).getTime()-this.lastConnectionEstablishedTime_>3e4&&(this.reconnectDelay_=Be),this.lastConnectionEstablishedTime_=null}}else this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=(new Date).getTime();const e=Math.max(0,(new Date).getTime()-this.lastConnectionAttemptTime_);let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_('Trying to reconnect in '+t+'ms'),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,1.3*this.reconnectDelay_)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_('Making a connection attempt'),this.lastConnectionAttemptTime_=(new Date).getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),n=this.onRealtimeDisconnect_.bind(this),i=this.id+':'+Ve.nextConnectionId_++,r=this.lastSessionId;let s=!1,o=null;const a=function(){o?o.close():(s=!0,n())},l=function(e){(0,h.assert)(o,"sendRequest call when we're not connected not allowed."),o.sendRequest(e)};this.realtime_={close:a,sendRequest:l};const c=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[a,l]=await Promise.all([this.authTokenProvider_.getToken(c),this.appCheckTokenProvider_.getToken(c)]);s?E('getToken() completed but was canceled'):(E('getToken() completed. Creating connection.'),this.authToken_=a&&a.accessToken,this.appCheckToken_=l&&l.token,o=new ge(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,n,e=>{R(e+' ('+this.repoInfo_.toString()+')'),this.interrupt("server_kill")},r))}catch(e){this.log_('Failed to get token: '+e),s||(this.repoInfo_.nodeAdmin&&R(e),a())}}}interrupt(e){E('Interrupting connection for reason: '+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){E('Resuming connection for reason: '+e),delete this.interruptReasons_[e],(0,h.isEmpty)(this.interruptReasons_)&&(this.reconnectDelay_=Be,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const t=e-(new Date).getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&'h'in t.request&&t.queued&&(t.onComplete&&t.onComplete('disconnect'),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}0===this.outstandingPutCount_&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let n;n=t?t.map(e=>W(e)).join('$'):'default';const i=this.removeListen_(e,n);i&&i.onComplete&&i.onComplete('permission_denied')}removeListen_(e,t){const n=new we(e).toString();let i;if(this.listens.has(n)){const e=this.listens.get(n);i=e.get(t),e.delete(t),0===e.size&&this.listens.delete(n)}else i=void 0;return i}onAuthRevoked_(e,t){E('Auth token revoked: '+e+'/'+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),'invalid_token'!==e&&'permission_denied'!==e||(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=3&&(this.reconnectDelay_=3e4,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){E('App check token revoked: '+e+'/'+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,'invalid_token'!==e&&'permission_denied'!==e||(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=3&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):'msg'in e&&console.log('FIREBASE: '+e.msg.replace('\n','\nFIREBASE: '))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let t='js';(0,h.isNodeSdk)()&&(t=this.repoInfo_.nodeAdmin?'admin_node':'node'),e['sdk.'+t+'.'+p.replace(/\./g,'-')]=1,(0,h.isMobileCordova)()?e['framework.cordova']=1:(0,h.isReactNative)()&&(e['framework.reactnative']=1),this.reportStats(e)}shouldReconnect_(){const e=Ce.getInstance().currentlyOnline();return(0,h.isEmpty)(this.interruptReasons_)&&e}}Ve.nextPersistentConnectionId_=0,Ve.nextConnectionId_=0;
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class He{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new He(e,t)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ze{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const n=new He(A,e),i=new He(A,t);return 0!==this.compare(n,i)}minPost(){return He.MIN}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let Ye;class Ke extends ze{static get __EMPTY_NODE(){return Ye}static set __EMPTY_NODE(e){Ye=e}compare(e,t){return q(e.name,t.name)}isDefinedOn(e){throw(0,h.assertionError)('KeyIndex.isDefinedOn not expected to be called.')}indexedValueChanged(e,t){return!1}minPost(){return He.MIN}maxPost(){return new He(M,Ye)}makePost(e,t){return(0,h.assert)('string'==typeof e,'KeyIndex indexValue must always be a string.'),new He(e,Ye)}toString(){return'.key'}}const Qe=new Ke;
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ge{constructor(e,t,n,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let s=1;for(;!e.isEmpty();)if(s=t?n(e.key,t):1,i&&(s*=-1),s<0)e=this.isReverse_?e.left:e.right;else{if(0===s){this.nodeStack_.push(e);break}this.nodeStack_.push(e),e=this.isReverse_?e.right:e.left}}getNext(){if(0===this.nodeStack_.length)return null;let e,t=this.nodeStack_.pop();if(e=this.resultGenerator_?this.resultGenerator_(t.key,t.value):{key:t.key,value:t.value},this.isReverse_)for(t=t.left;!t.isEmpty();)this.nodeStack_.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack_.push(t),t=t.left;return e}hasNext(){return this.nodeStack_.length>0}peek(){if(0===this.nodeStack_.length)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class $e{constructor(e,t,n,i,r){this.key=e,this.value=t,this.color=null!=n?n:$e.RED,this.left=null!=i?i:Xe.EMPTY_NODE,this.right=null!=r?r:Xe.EMPTY_NODE}copy(e,t,n,i,r){return new $e(null!=e?e:this.key,null!=t?t:this.value,null!=n?n:this.color,null!=i?i:this.left,null!=r?r:this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let i=this;const r=n(e,i.key);return i=r<0?i.copy(null,null,null,i.left.insert(e,t,n),null):0===r?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,n)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return Xe.EMPTY_NODE;let e=this;return e.left.isRed_()||e.left.left.isRed_()||(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let n,i;if(n=this,t(e,n.key)<0)n.left.isEmpty()||n.left.isRed_()||n.left.left.isRed_()||(n=n.moveRedLeft_()),n=n.copy(null,null,null,n.left.remove(e,t),null);else{if(n.left.isRed_()&&(n=n.rotateRight_()),n.right.isEmpty()||n.right.isRed_()||n.right.left.isRed_()||(n=n.moveRedRight_()),0===t(e,n.key)){if(n.right.isEmpty())return Xe.EMPTY_NODE;i=n.right.min_(),n=n.copy(i.key,i.value,null,null,n.right.removeMin_())}n=n.copy(null,null,null,null,n.right.remove(e,t))}return n.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,$e.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,$e.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error('Red node has red child('+this.key+','+this.value+')');if(this.right.isRed_())throw new Error('Right child of ('+this.key+','+this.value+') is red');const e=this.left.check_();if(e!==this.right.check_())throw new Error('Black depths differ');return e+(this.isRed_()?0:1)}}$e.RED=!0,$e.BLACK=!1;class Xe{constructor(e,t=Xe.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new Xe(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,$e.BLACK,null,null))}remove(e){return new Xe(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,$e.BLACK,null,null))}get(e){let t,n=this.root_;for(;!n.isEmpty();){if(t=this.comparator_(e,n.key),0===t)return n.value;t<0?n=n.left:t>0&&(n=n.right)}return null}getPredecessorKey(e){let t,n=this.root_,i=null;for(;!n.isEmpty();){if(t=this.comparator_(e,n.key),0===t){if(n.left.isEmpty())return i?i.key:null;for(n=n.left;!n.right.isEmpty();)n=n.right;return n.key}t<0?n=n.left:t>0&&(i=n,n=n.right)}throw new Error('Attempted to find predecessor key for a nonexistent key.  What gives?')}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Ge(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new Ge(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new Ge(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new Ge(this.root_,null,this.comparator_,!0,e)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function Je(e,t){return q(e.name,t.name)}function Ze(e,t){return q(e,t)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let et;Xe.EMPTY_NODE=new class{copy(e,t,n,i,r){return this}insert(e,t,n){return new $e(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}};const tt=function(e){return'number'==typeof e?'number:'+B(e):'string:'+e},nt=function(e){if(e.isLeafNode()){const t=e.val();(0,h.assert)('string'==typeof t||'number'==typeof t||'object'==typeof t&&(0,h.contains)(t,'.sv'),'Priority must be a string or number.')}else(0,h.assert)(e===et||e.isEmpty(),'priority of unexpected type.');(0,h.assert)(e===et||e.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
let it,rt,st;class ot{static set __childrenNodeConstructor(e){it=e}static get __childrenNodeConstructor(){return it}constructor(e,t=ot.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,(0,h.assert)(void 0!==this.value_&&null!==this.value_,"LeafNode shouldn't be created with null/undefined value."),nt(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new ot(this.value_,e)}getImmediateChild(e){return'.priority'===e?this.priorityNode_:ot.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return Re(e)?this:'.priority'===Te(e)?this.priorityNode_:ot.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return'.priority'===e?this.updatePriority(t):t.isEmpty()&&'.priority'!==e?this:ot.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const n=Te(e);return null===n?t:t.isEmpty()&&'.priority'!==n?this:((0,h.assert)('.priority'!==n||1===Ie(e),'.priority must be the last token in a path'),this.updateImmediateChild(n,ot.__childrenNodeConstructor.EMPTY_NODE.updateChild(ke(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{'.value':this.getValue(),'.priority':this.getPriority().val()}:this.getValue()}hash(){if(null===this.lazyHash_){let e='';this.priorityNode_.isEmpty()||(e+='priority:'+tt(this.priorityNode_.val())+':');const t=typeof this.value_;e+=t+':',e+='number'===t?B(this.value_):this.value_,this.lazyHash_=b(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===ot.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof ot.__childrenNodeConstructor?-1:((0,h.assert)(e.isLeafNode(),'Unknown node type'),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,n=typeof this.value_,i=ot.VALUE_TYPE_ORDER.indexOf(t),r=ot.VALUE_TYPE_ORDER.indexOf(n);return(0,h.assert)(i>=0,'Unknown leaf type: '+t),(0,h.assert)(r>=0,'Unknown leaf type: '+n),i===r?'object'===n?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}return!1}}ot.VALUE_TYPE_ORDER=['object','boolean','number','string'];const at=new class extends ze{compare(e,t){const n=e.node.getPriority(),i=t.node.getPriority(),r=n.compareTo(i);return 0===r?q(e.name,t.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return He.MIN}maxPost(){return new He(M,new ot('[PRIORITY-POST]',st))}makePost(e,t){const n=rt(e);return new He(t,new ot('[PRIORITY-POST]',n))}toString(){return'.priority'}},lt=Math.log(2);
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ht{constructor(e){var t;this.count=(t=e+1,parseInt(Math.log(t)/lt,10)),this.current_=this.count-1;const n=(i=this.count,parseInt(Array(i+1).join('1'),2));var i;this.bits_=e+1&n}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const ct=function(e,t,n,i){e.sort(t);const r=function(t,i){const s=i-t;let o,a;if(0===s)return null;if(1===s)return o=e[t],a=n?n(o):o,new $e(a,o.node,$e.BLACK,null,null);{const l=parseInt(s/2,10)+t,h=r(t,l),c=r(l+1,i);return o=e[l],a=n?n(o):o,new $e(a,o.node,$e.BLACK,h,c)}},s=(function(t){let i=null,s=null,o=e.length;const a=function(t,i){const s=o-t,a=o;o-=t;const h=r(s+1,a),c=e[s],u=n?n(c):c;l(new $e(u,c.node,i,null,h))},l=function(e){i?(i.left=e,i=e):(s=e,i=e)};for(let e=0;e<t.count;++e){const n=t.nextBitIsOne(),i=Math.pow(2,t.count-(e+1));n?a(i,$e.BLACK):(a(i,$e.BLACK),a(i,$e.RED))}return s})(new ht(e.length));return new Xe(i||t,s)};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let ut;const dt={};class pt{static get Default(){return(0,h.assert)(dt&&at,'ChildrenNode.ts has not been loaded'),ut=ut||new pt({'.priority':dt},{'.priority':at}),ut}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){const t=(0,h.safeGet)(this.indexes_,e);if(!t)throw new Error('No index defined for '+e);return t instanceof Xe?t:null}hasIndex(e){return(0,h.contains)(this.indexSet_,e.toString())}addIndex(e,t){(0,h.assert)(e!==Qe,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const n=[];let i=!1;const r=t.getIterator(He.Wrap);let s,o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),n.push(o),o=r.getNext();s=i?ct(n,e.getCompare()):dt;const a=e.toString(),l={...this.indexSet_};l[a]=e;const c={...this.indexes_};return c[a]=s,new pt(c,l)}addToIndexes(e,t){const n=(0,h.map)(this.indexes_,(n,i)=>{const r=(0,h.safeGet)(this.indexSet_,i);if((0,h.assert)(r,'Missing index implementation for '+i),n===dt){if(r.isDefinedOn(e.node)){const n=[],i=t.getIterator(He.Wrap);let s=i.getNext();for(;s;)s.name!==e.name&&n.push(s),s=i.getNext();return n.push(e),ct(n,r.getCompare())}return dt}{const i=t.get(e.name);let r=n;return i&&(r=r.remove(new He(e.name,i))),r.insert(e,e.node)}});return new pt(n,this.indexSet_)}removeFromIndexes(e,t){const n=(0,h.map)(this.indexes_,n=>{if(n===dt)return n;{const i=t.get(e.name);return i?n.remove(new He(e.name,i)):n}});return new pt(n,this.indexSet_)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let _t;class ft{static get EMPTY_NODE(){return _t||(_t=new ft(new Xe(Ze),null,pt.Default))}constructor(e,t,n){this.children_=e,this.priorityNode_=t,this.indexMap_=n,this.lazyHash_=null,this.priorityNode_&&nt(this.priorityNode_),this.children_.isEmpty()&&(0,h.assert)(!this.priorityNode_||this.priorityNode_.isEmpty(),'An empty node cannot have a priority')}isLeafNode(){return!1}getPriority(){return this.priorityNode_||_t}updatePriority(e){return this.children_.isEmpty()?this:new ft(this.children_,e,this.indexMap_)}getImmediateChild(e){if('.priority'===e)return this.getPriority();{const t=this.children_.get(e);return null===t?_t:t}}getChild(e){const t=Te(e);return null===t?this:this.getImmediateChild(t).getChild(ke(e))}hasChild(e){return null!==this.children_.get(e)}updateImmediateChild(e,t){if((0,h.assert)(t,'We should always be passing snapshot nodes'),'.priority'===e)return this.updatePriority(t);{const n=new He(e,t);let i,r;t.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(n,this.children_)):(i=this.children_.insert(e,t),r=this.indexMap_.addToIndexes(n,this.children_));const s=i.isEmpty()?_t:this.priorityNode_;return new ft(i,s,r)}}updateChild(e,t){const n=Te(e);if(null===n)return t;{(0,h.assert)('.priority'!==Te(e)||1===Ie(e),'.priority must be the last token in a path');const i=this.getImmediateChild(n).updateChild(ke(e),t);return this.updateImmediateChild(n,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let n=0,i=0,r=!0;if(this.forEachChild(at,(s,o)=>{t[s]=o.val(e),n++,r&&ft.INTEGER_REGEXP_.test(s)?i=Math.max(i,Number(s)):r=!1}),!e&&r&&i<2*n){const e=[];for(const n in t)e[n]=t[n];return e}return e&&!this.getPriority().isEmpty()&&(t['.priority']=this.getPriority().val()),t}hash(){if(null===this.lazyHash_){let e='';this.getPriority().isEmpty()||(e+='priority:'+tt(this.getPriority().val())+':'),this.forEachChild(at,(t,n)=>{const i=n.hash();''!==i&&(e+=':'+t+':'+i)}),this.lazyHash_=''===e?'':b(e)}return this.lazyHash_}getPredecessorChildName(e,t,n){const i=this.resolveIndex_(n);if(i){const n=i.getPredecessorKey(new He(e,t));return n?n.name:null}return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const e=t.minKey();return e&&e.name}return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new He(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const e=t.maxKey();return e&&e.name}return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new He(t,this.children_.get(t)):null}forEachChild(e,t){const n=this.resolveIndex_(e);return n?n.inorderTraversal(e=>t(e.name,e.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const n=this.resolveIndex_(t);if(n)return n.getIteratorFrom(e,e=>e);{const n=this.children_.getIteratorFrom(e.name,He.Wrap);let i=n.peek();for(;null!=i&&t.compare(i,e)<0;)n.getNext(),i=n.peek();return n}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const n=this.resolveIndex_(t);if(n)return n.getReverseIteratorFrom(e,e=>e);{const n=this.children_.getReverseIteratorFrom(e.name,He.Wrap);let i=n.peek();for(;null!=i&&t.compare(i,e)>0;)n.getNext(),i=n.peek();return n}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===mt?-1:0}withIndex(e){if(e===Qe||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new ft(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===Qe||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const t=e;if(this.getPriority().equals(t.getPriority())){if(this.children_.count()===t.children_.count()){const e=this.getIterator(at),n=t.getIterator(at);let i=e.getNext(),r=n.getNext();for(;i&&r;){if(i.name!==r.name||!i.node.equals(r.node))return!1;i=e.getNext(),r=n.getNext()}return null===i&&null===r}return!1}return!1}}resolveIndex_(e){return e===Qe?null:this.indexMap_.get(e.toString())}}ft.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;const mt=new class extends ft{constructor(){super(new Xe(Ze),ft.EMPTY_NODE,pt.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return ft.EMPTY_NODE}isEmpty(){return!1}};Object.defineProperties(He,{MIN:{value:new He(A,ft.EMPTY_NODE)},MAX:{value:new He(M,mt)}}),Ke.__EMPTY_NODE=ft.EMPTY_NODE,ot.__childrenNodeConstructor=ft,et=mt,(function(e){st=e})(mt);
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const gt=!0;function yt(e,t=null){if(null===e)return ft.EMPTY_NODE;if('object'==typeof e&&'.priority'in e&&(t=e['.priority']),(0,h.assert)(null===t||'string'==typeof t||'number'==typeof t||'object'==typeof t&&'.sv'in t,'Invalid priority type found: '+typeof t),'object'==typeof e&&'.value'in e&&null!==e['.value']&&(e=e['.value']),'object'!=typeof e||'.sv'in e){return new ot(e,yt(t))}if(e instanceof Array||!gt){let n=ft.EMPTY_NODE;return U(e,(t,i)=>{if((0,h.contains)(e,t)&&'.'!==t.substring(0,1)){const e=yt(i);!e.isLeafNode()&&e.isEmpty()||(n=n.updateImmediateChild(t,e))}}),n.updatePriority(yt(t))}{const n=[];let i=!1;if(U(e,(e,t)=>{if('.'!==e.substring(0,1)){const r=yt(t);r.isEmpty()||(i=i||!r.getPriority().isEmpty(),n.push(new He(e,r)))}}),0===n.length)return ft.EMPTY_NODE;const r=ct(n,Je,e=>e.name,Ze);if(i){const e=ct(n,at.getCompare());return new ft(r,yt(t),new pt({'.priority':e},{'.priority':at}))}return new ft(r,yt(t),pt.Default)}}!(function(e){rt=e})(yt);
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class vt extends ze{constructor(e){super(),this.indexPath_=e,(0,h.assert)(!Re(e)&&'.priority'!==Te(e),"Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){const n=this.extractChild(e.node),i=this.extractChild(t.node),r=n.compareTo(i);return 0===r?q(e.name,t.name):r}makePost(e,t){const n=yt(e),i=ft.EMPTY_NODE.updateChild(this.indexPath_,n);return new He(t,i)}maxPost(){const e=ft.EMPTY_NODE.updateChild(this.indexPath_,mt);return new He(M,e)}toString(){return Se(this.indexPath_,0).join('/')}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Ct=new class extends ze{compare(e,t){const n=e.node.compareTo(t.node);return 0===n?q(e.name,t.name):n}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return He.MIN}maxPost(){return He.MAX}makePost(e,t){const n=yt(e);return new He(t,n)}toString(){return'.value'}};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function wt(e){return{type:"value",snapshotNode:e}}function bt(e,t){return{type:"child_added",snapshotNode:t,childName:e}}function Tt(e,t){return{type:"child_removed",snapshotNode:t,childName:e}}function It(e,t,n){return{type:"child_changed",snapshotNode:t,childName:e,oldSnap:n}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class kt{constructor(e){this.index_=e}updateChild(e,t,n,i,r,s){(0,h.assert)(e.isIndexed(this.index_),'A node must be indexed if only a child is updated');const o=e.getImmediateChild(t);return o.getChild(i).equals(n.getChild(i))&&o.isEmpty()===n.isEmpty()?e:(null!=s&&(n.isEmpty()?e.hasChild(t)?s.trackChildChange(Tt(t,o)):(0,h.assert)(e.isLeafNode(),'A child remove without an old child only makes sense on a leaf node'):o.isEmpty()?s.trackChildChange(bt(t,n)):s.trackChildChange(It(t,n,o))),e.isLeafNode()&&n.isEmpty()?e:e.updateImmediateChild(t,n).withIndex(this.index_))}updateFullNode(e,t,n){return null!=n&&(e.isLeafNode()||e.forEachChild(at,(e,i)=>{t.hasChild(e)||n.trackChildChange(Tt(e,i))}),t.isLeafNode()||t.forEachChild(at,(t,i)=>{if(e.hasChild(t)){const r=e.getImmediateChild(t);r.equals(i)||n.trackChildChange(It(t,i,r))}else n.trackChildChange(bt(t,i))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?ft.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Pt{constructor(e){this.indexedFilter_=new kt(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Pt.getStartPost_(e),this.endPost_=Pt.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,n=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&n}updateChild(e,t,n,i,r,s){return this.matches(new He(t,n))||(n=ft.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,n,i,r,s)}updateFullNode(e,t,n){t.isLeafNode()&&(t=ft.EMPTY_NODE);let i=t.withIndex(this.index_);i=i.updatePriority(ft.EMPTY_NODE);const r=this;return t.forEachChild(at,(e,t)=>{r.matches(new He(e,t))||(i=i.updateImmediateChild(e,ft.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,n)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}return e.getIndex().maxPost()}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Et{constructor(e){this.withinDirectionalStart=e=>this.reverse_?this.withinEndPost(e):this.withinStartPost(e),this.withinDirectionalEnd=e=>this.reverse_?this.withinStartPost(e):this.withinEndPost(e),this.withinStartPost=e=>{const t=this.index_.compare(this.rangedFilter_.getStartPost(),e);return this.startIsInclusive_?t<=0:t<0},this.withinEndPost=e=>{const t=this.index_.compare(e,this.rangedFilter_.getEndPost());return this.endIsInclusive_?t<=0:t<0},this.rangedFilter_=new Pt(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,n,i,r,s){return this.rangedFilter_.matches(new He(t,n))||(n=ft.EMPTY_NODE),e.getImmediateChild(t).equals(n)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,n,i,r,s):this.fullLimitUpdateChild_(e,t,n,r,s)}updateFullNode(e,t,n){let i;if(t.isLeafNode()||t.isEmpty())i=ft.EMPTY_NODE.withIndex(this.index_);else if(2*this.limit_<t.numChildren()&&t.isIndexed(this.index_)){let e;i=ft.EMPTY_NODE.withIndex(this.index_),e=this.reverse_?t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let n=0;for(;e.hasNext()&&n<this.limit_;){const t=e.getNext();if(this.withinDirectionalStart(t)){if(!this.withinDirectionalEnd(t))break;i=i.updateImmediateChild(t.name,t.node),n++}}}else{let e;i=t.withIndex(this.index_),i=i.updatePriority(ft.EMPTY_NODE),e=this.reverse_?i.getReverseIterator(this.index_):i.getIterator(this.index_);let n=0;for(;e.hasNext();){const t=e.getNext();n<this.limit_&&this.withinDirectionalStart(t)&&this.withinDirectionalEnd(t)?n++:i=i.updateImmediateChild(t.name,ft.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,n)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,n,i,r){let s;if(this.reverse_){const e=this.index_.getCompare();s=(t,n)=>e(n,t)}else s=this.index_.getCompare();const o=e;(0,h.assert)(o.numChildren()===this.limit_,'');const a=new He(t,n),l=this.reverse_?o.getFirstChild(this.index_):o.getLastChild(this.index_),c=this.rangedFilter_.matches(a);if(o.hasChild(t)){const e=o.getImmediateChild(t);let h=i.getChildAfterChild(this.index_,l,this.reverse_);for(;null!=h&&(h.name===t||o.hasChild(h.name));)h=i.getChildAfterChild(this.index_,h,this.reverse_);const u=null==h?1:s(h,a);if(c&&!n.isEmpty()&&u>=0)return null!=r&&r.trackChildChange(It(t,n,e)),o.updateImmediateChild(t,n);{null!=r&&r.trackChildChange(Tt(t,e));const n=o.updateImmediateChild(t,ft.EMPTY_NODE);return null!=h&&this.rangedFilter_.matches(h)?(null!=r&&r.trackChildChange(bt(h.name,h.node)),n.updateImmediateChild(h.name,h.node)):n}}return n.isEmpty()?e:c&&s(l,a)>=0?(null!=r&&(r.trackChildChange(Tt(l.name,l.node)),r.trackChildChange(bt(t,n))),o.updateImmediateChild(t,n).updateImmediateChild(l.name,ft.EMPTY_NODE)):e}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class St{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_='',this.indexStartValue_=null,this.indexStartName_='',this.indexEndValue_=null,this.indexEndName_='',this.index_=at}hasStart(){return this.startSet_}isViewFromLeft(){return''===this.viewFrom_?this.startSet_:"l"===this.viewFrom_}getIndexStartValue(){return(0,h.assert)(this.startSet_,'Only valid if start has been set'),this.indexStartValue_}getIndexStartName(){return(0,h.assert)(this.startSet_,'Only valid if start has been set'),this.startNameSet_?this.indexStartName_:A}hasEnd(){return this.endSet_}getIndexEndValue(){return(0,h.assert)(this.endSet_,'Only valid if end has been set'),this.indexEndValue_}getIndexEndName(){return(0,h.assert)(this.endSet_,'Only valid if end has been set'),this.endNameSet_?this.indexEndName_:M}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&''!==this.viewFrom_}getLimit(){return(0,h.assert)(this.limitSet_,'Only valid if limit has been set'),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===at}copy(){const e=new St;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function Nt(e,t){const n=e.copy();return n.limitSet_=!0,n.limit_=t,n.viewFrom_="l",n}function xt(e,t){const n=e.copy();return n.limitSet_=!0,n.limit_=t,n.viewFrom_="r",n}function Rt(e,t,n){const i=e.copy();return i.startSet_=!0,void 0===t&&(t=null),i.indexStartValue_=t,null!=n?(i.startNameSet_=!0,i.indexStartName_=n):(i.startNameSet_=!1,i.indexStartName_=''),i}function Dt(e,t,n){let i;return i=e.index_===Qe||n?Rt(e,t,n):Rt(e,t,M),i.startAfterSet_=!0,i}function Ot(e,t,n){const i=e.copy();return i.endSet_=!0,void 0===t&&(t=null),i.indexEndValue_=t,void 0!==n?(i.endNameSet_=!0,i.indexEndName_=n):(i.endNameSet_=!1,i.indexEndName_=''),i}function At(e,t,n){let i;return i=e.index_===Qe||n?Ot(e,t,n):Ot(e,t,A),i.endBeforeSet_=!0,i}function Mt(e,t){const n=e.copy();return n.index_=t,n}function qt(e){const t={};if(e.isDefault())return t;let n;if(e.index_===at?n="$priority":e.index_===Ct?n="$value":e.index_===Qe?n="$key":((0,h.assert)(e.index_ instanceof vt,'Unrecognized index type!'),n=e.index_.toString()),t.orderBy=(0,h.stringify)(n),e.startSet_){const n=e.startAfterSet_?"startAfter":"startAt";t[n]=(0,h.stringify)(e.indexStartValue_),e.startNameSet_&&(t[n]+=','+(0,h.stringify)(e.indexStartName_))}if(e.endSet_){const n=e.endBeforeSet_?"endBefore":"endAt";t[n]=(0,h.stringify)(e.indexEndValue_),e.endNameSet_&&(t[n]+=','+(0,h.stringify)(e.indexEndName_))}return e.limitSet_&&(e.isViewFromLeft()?t.limitToFirst=e.limit_:t.limitToLast=e.limit_),t}function Ft(e){const t={};if(e.startSet_&&(t.sp=e.indexStartValue_,e.startNameSet_&&(t.sn=e.indexStartName_),t.sin=!e.startAfterSet_),e.endSet_&&(t.ep=e.indexEndValue_,e.endNameSet_&&(t.en=e.indexEndName_),t.ein=!e.endBeforeSet_),e.limitSet_){t.l=e.limit_;let n=e.viewFrom_;''===n&&(n=e.isViewFromLeft()?"l":"r"),t.vf=n}return e.index_!==at&&(t.i=e.index_.toString()),t}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Lt extends ye{reportStats(e){throw new Error('Method not implemented.')}static getListenId_(e,t){return void 0!==t?'tag$'+t:((0,h.assert)(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,n,i){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=n,this.appCheckTokenProvider_=i,this.log_=S('p:rest:'),this.listens_={}}listen(e,t,n,i){const r=e._path.toString();this.log_('Listen called for '+r+' '+e._queryIdentifier);const s=Lt.getListenId_(e,n),o={};this.listens_[s]=o;const a=qt(e._queryParams);this.restRequest_(r+'.json',a,(e,t)=>{let a=t;if(404===e&&(a=null,e=null),null===e&&this.onDataUpdate_(r,a,!1,n),(0,h.safeGet)(this.listens_,s)===o){let t;t=e?401===e?'permission_denied':'rest_error:'+e:'ok',i(t,null)}})}unlisten(e,t){const n=Lt.getListenId_(e,t);delete this.listens_[n]}get(e){const t=qt(e._queryParams),n=e._path.toString(),i=new h.Deferred;return this.restRequest_(n+'.json',t,(e,t)=>{let r=t;404===e&&(r=null,e=null),null===e?(this.onDataUpdate_(n,r,!1,null),i.resolve(r)):i.reject(new Error(r))}),i.promise}refreshAuthToken(e){}restRequest_(e,t={},n){return t.format='export',Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(t.auth=i.accessToken),r&&r.token&&(t.ac=r.token);const s=(this.repoInfo_.secure?'https://':'http://')+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+(0,h.querystring)(t);this.log_('Sending REST request for '+s);const o=new XMLHttpRequest;o.onreadystatechange=()=>{if(n&&4===o.readyState){this.log_('REST Response for '+s+' received. status:',o.status,'response:',o.responseText);let e=null;if(o.status>=200&&o.status<300){try{e=(0,h.jsonEval)(o.responseText)}catch(e){R('Failed to parse JSON response for '+s+': '+o.responseText)}n(null,e)}else 401!==o.status&&404!==o.status&&R('Got unsuccessful REST response for '+s+' Status: '+o.status),n(o.status);n=null}},o.open('GET',s,!0),o.send()})}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Wt{constructor(){this.rootNode_=ft.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function jt(){return{value:null,children:new Map}}function Ut(e,t,n){if(Re(t))e.value=n,e.children.clear();else if(null!==e.value)e.value=e.value.updateChild(t,n);else{const i=Te(t);e.children.has(i)||e.children.set(i,jt());Ut(e.children.get(i),t=ke(t),n)}}function Bt(e,t){if(Re(t))return e.value=null,e.children.clear(),!0;if(null!==e.value){if(e.value.isLeafNode())return!1;{const n=e.value;return e.value=null,n.forEachChild(at,(t,n)=>{Ut(e,new we(t),n)}),Bt(e,t)}}if(e.children.size>0){const n=Te(t);if(t=ke(t),e.children.has(n)){Bt(e.children.get(n),t)&&e.children.delete(n)}return 0===e.children.size}return!0}function Vt(e,t,n){null!==e.value?n(t,e.value):Ht(e,(e,i)=>{Vt(i,new we(t.toString()+'/'+e),n)})}function Ht(e,t){e.children.forEach((e,n)=>{t(n,e)})}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class zt{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),t={...e};return this.last_&&U(this.last_,(e,n)=>{t[e]=t[e]-n}),this.last_=e,t}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Yt{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new zt(e);const n=1e4+2e4*Math.random();K(this.reportStats_.bind(this),Math.floor(n))}reportStats_(){const e=this.statsListener_.get(),t={};let n=!1;U(e,(e,i)=>{i>0&&(0,h.contains)(this.statsToReport_,e)&&(t[e]=i,n=!0)}),n&&this.server_.reportStats(t),K(this.reportStats_.bind(this),Math.floor(2*Math.random()*3e5))}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */var Kt;function Qt(e){return{fromUser:!1,fromServer:!0,queryId:e,tagged:!0}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */!(function(e){e[e.OVERWRITE=0]="OVERWRITE",e[e.MERGE=1]="MERGE",e[e.ACK_USER_WRITE=2]="ACK_USER_WRITE",e[e.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Kt||(Kt={}));class Gt{constructor(e,t,n){this.path=e,this.affectedTree=t,this.revert=n,this.type=Kt.ACK_USER_WRITE,this.source={fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}operationForChild(e){if(Re(this.path)){if(null!=this.affectedTree.value)return(0,h.assert)(this.affectedTree.children.isEmpty(),'affectedTree should not have overlapping affected paths.'),this;{const t=this.affectedTree.subtree(new we(e));return new Gt(be(),t,this.revert)}}return(0,h.assert)(Te(this.path)===e,'operationForChild called for unrelated child.'),new Gt(ke(this.path),this.affectedTree,this.revert)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class $t{constructor(e,t){this.source=e,this.path=t,this.type=Kt.LISTEN_COMPLETE}operationForChild(e){return Re(this.path)?new $t(this.source,be()):new $t(this.source,ke(this.path))}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Xt{constructor(e,t,n){this.source=e,this.path=t,this.snap=n,this.type=Kt.OVERWRITE}operationForChild(e){return Re(this.path)?new Xt(this.source,be(),this.snap.getImmediateChild(e)):new Xt(this.source,ke(this.path),this.snap)}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Jt{constructor(e,t,n){this.source=e,this.path=t,this.children=n,this.type=Kt.MERGE}operationForChild(e){if(Re(this.path)){const t=this.children.subtree(new we(e));return t.isEmpty()?null:t.value?new Xt(this.source,be(),t.value):new Jt(this.source,be(),t)}return(0,h.assert)(Te(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Jt(this.source,ke(this.path),this.children)}toString(){return'Operation('+this.path+': '+this.source.toString()+' merge: '+this.children.toString()+')'}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Zt{constructor(e,t,n){this.node_=e,this.fullyInitialized_=t,this.filtered_=n}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(Re(e))return this.isFullyInitialized()&&!this.filtered_;const t=Te(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class en{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function tn(e,t,n,i){const r=[],s=[];return t.forEach(t=>{var n;"child_changed"===t.type&&e.index_.indexedValueChanged(t.oldSnap,t.snapshotNode)&&s.push((n=t.childName,{type:"child_moved",snapshotNode:t.snapshotNode,childName:n}))}),nn(e,r,"child_removed",t,i,n),nn(e,r,"child_added",t,i,n),nn(e,r,"child_moved",s,i,n),nn(e,r,"child_changed",t,i,n),nn(e,r,"value",t,i,n),r}function nn(e,t,n,i,r,s){const o=i.filter(e=>e.type===n);o.sort((t,n)=>sn(e,t,n)),o.forEach(n=>{const i=rn(e,n,s);r.forEach(r=>{r.respondsTo(n.type)&&t.push(r.createEvent(i,e.query_))})})}function rn(e,t,n){return'value'===t.type||'child_removed'===t.type||(t.prevName=n.getPredecessorChildName(t.childName,t.snapshotNode,e.index_)),t}function sn(e,t,n){if(null==t.childName||null==n.childName)throw(0,h.assertionError)('Should only compare child_ events.');const i=new He(t.childName,t.snapshotNode),r=new He(n.childName,n.snapshotNode);return e.index_.compare(i,r)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function on(e,t){return{eventCache:e,serverCache:t}}function an(e,t,n,i){return on(new Zt(t,n,i),e.serverCache)}function ln(e,t,n,i){return on(e.eventCache,new Zt(t,n,i))}function hn(e){return e.eventCache.isFullyInitialized()?e.eventCache.getNode():null}function cn(e){return e.serverCache.isFullyInitialized()?e.serverCache.getNode():null}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let un;const dn=()=>(un||(un=new Xe(F)),un);class pn{static fromObject(e){let t=new pn(null);return U(e,(e,n)=>{t=t.set(new we(e),n)}),t}constructor(e,t=dn()){this.value=e,this.children=t}isEmpty(){return null===this.value&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(null!=this.value&&t(this.value))return{path:be(),value:this.value};if(Re(e))return null;{const n=Te(e),i=this.children.get(n);if(null!==i){const r=i.findRootMostMatchingPathAndValue(ke(e),t);if(null!=r){return{path:xe(new we(n),r.path),value:r.value}}return null}return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(Re(e))return this;{const t=Te(e),n=this.children.get(t);return null!==n?n.subtree(ke(e)):new pn(null)}}set(e,t){if(Re(e))return new pn(t,this.children);{const n=Te(e),i=(this.children.get(n)||new pn(null)).set(ke(e),t),r=this.children.insert(n,i);return new pn(this.value,r)}}remove(e){if(Re(e))return this.children.isEmpty()?new pn(null):new pn(null,this.children);{const t=Te(e),n=this.children.get(t);if(n){const i=n.remove(ke(e));let r;return r=i.isEmpty()?this.children.remove(t):this.children.insert(t,i),null===this.value&&r.isEmpty()?new pn(null):new pn(this.value,r)}return this}}get(e){if(Re(e))return this.value;{const t=Te(e),n=this.children.get(t);return n?n.get(ke(e)):null}}setTree(e,t){if(Re(e))return t;{const n=Te(e),i=(this.children.get(n)||new pn(null)).setTree(ke(e),t);let r;return r=i.isEmpty()?this.children.remove(n):this.children.insert(n,i),new pn(this.value,r)}}fold(e){return this.fold_(be(),e)}fold_(e,t){const n={};return this.children.inorderTraversal((i,r)=>{n[i]=r.fold_(xe(e,i),t)}),t(e,this.value,n)}findOnPath(e,t){return this.findOnPath_(e,be(),t)}findOnPath_(e,t,n){const i=!!this.value&&n(t,this.value);if(i)return i;if(Re(e))return null;{const i=Te(e),r=this.children.get(i);return r?r.findOnPath_(ke(e),xe(t,i),n):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,be(),t)}foreachOnPath_(e,t,n){if(Re(e))return this;{this.value&&n(t,this.value);const i=Te(e),r=this.children.get(i);return r?r.foreachOnPath_(ke(e),xe(t,i),n):new pn(null)}}foreach(e){this.foreach_(be(),e)}foreach_(e,t){this.children.inorderTraversal((n,i)=>{i.foreach_(xe(e,n),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,n)=>{n.value&&e(t,n.value)})}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class _n{constructor(e){this.writeTree_=e}static empty(){return new _n(new pn(null))}}function fn(e,t,n){if(Re(t))return new _n(new pn(n));{const i=e.writeTree_.findRootMostValueAndPath(t);if(null!=i){const r=i.path;let s=i.value;const o=De(r,t);return s=s.updateChild(o,n),new _n(e.writeTree_.set(r,s))}{const i=new pn(n),r=e.writeTree_.setTree(t,i);return new _n(r)}}}function mn(e,t,n){let i=e;return U(n,(e,n)=>{i=fn(i,xe(t,e),n)}),i}function gn(e,t){if(Re(t))return _n.empty();{const n=e.writeTree_.setTree(t,new pn(null));return new _n(n)}}function yn(e,t){return null!=vn(e,t)}function vn(e,t){const n=e.writeTree_.findRootMostValueAndPath(t);return null!=n?e.writeTree_.get(n.path).getChild(De(n.path,t)):null}function Cn(e){const t=[],n=e.writeTree_.value;return null!=n?n.isLeafNode()||n.forEachChild(at,(e,n)=>{t.push(new He(e,n))}):e.writeTree_.children.inorderTraversal((e,n)=>{null!=n.value&&t.push(new He(e,n.value))}),t}function wn(e,t){if(Re(t))return e;{const n=vn(e,t);return new _n(null!=n?new pn(n):e.writeTree_.subtree(t))}}function bn(e){return e.writeTree_.isEmpty()}function Tn(e,t){return In(be(),e.writeTree_,t)}function In(e,t,n){if(null!=t.value)return n.updateChild(e,t.value);{let i=null;return t.children.inorderTraversal((t,r)=>{'.priority'===t?((0,h.assert)(null!==r.value,'Priority writes must always be leaf nodes'),i=r.value):n=In(xe(e,t),r,n)}),n.getChild(e).isEmpty()||null===i||(n=n.updateChild(xe(e,'.priority'),i)),n}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function kn(e,t){return Kn(t,e)}function Pn(e,t,n,i,r){(0,h.assert)(i>e.lastWriteId,'Stacking an older write on top of newer ones'),void 0===r&&(r=!0),e.allWrites.push({path:t,snap:n,writeId:i,visible:r}),r&&(e.visibleWrites=fn(e.visibleWrites,t,n)),e.lastWriteId=i}function En(e,t,n,i){(0,h.assert)(i>e.lastWriteId,'Stacking an older merge on top of newer ones'),e.allWrites.push({path:t,children:n,writeId:i,visible:!0}),e.visibleWrites=mn(e.visibleWrites,t,n),e.lastWriteId=i}function Sn(e,t){for(let n=0;n<e.allWrites.length;n++){const i=e.allWrites[n];if(i.writeId===t)return i}return null}function Nn(e,t){const n=e.allWrites.findIndex(e=>e.writeId===t);(0,h.assert)(n>=0,'removeWrite called with nonexistent writeId.');const i=e.allWrites[n];e.allWrites.splice(n,1);let r=i.visible,s=!1,o=e.allWrites.length-1;for(;r&&o>=0;){const t=e.allWrites[o];t.visible&&(o>=n&&xn(t,i.path)?r=!1:Me(i.path,t.path)&&(s=!0)),o--}if(r){if(s)return Rn(e),!0;if(i.snap)e.visibleWrites=gn(e.visibleWrites,i.path);else{U(i.children,t=>{e.visibleWrites=gn(e.visibleWrites,xe(i.path,t))})}return!0}return!1}function xn(e,t){if(e.snap)return Me(e.path,t);for(const n in e.children)if(e.children.hasOwnProperty(n)&&Me(xe(e.path,n),t))return!0;return!1}function Rn(e){e.visibleWrites=On(e.allWrites,Dn,be()),e.allWrites.length>0?e.lastWriteId=e.allWrites[e.allWrites.length-1].writeId:e.lastWriteId=-1}function Dn(e){return e.visible}function On(e,t,n){let i=_n.empty();for(let r=0;r<e.length;++r){const s=e[r];if(t(s)){const e=s.path;let t;if(s.snap)Me(n,e)?(t=De(n,e),i=fn(i,t,s.snap)):Me(e,n)&&(t=De(e,n),i=fn(i,be(),s.snap.getChild(t)));else{if(!s.children)throw(0,h.assertionError)('WriteRecord should have .snap or .children');if(Me(n,e))t=De(n,e),i=mn(i,t,s.children);else if(Me(e,n))if(t=De(e,n),Re(t))i=mn(i,be(),s.children);else{const e=(0,h.safeGet)(s.children,Te(t));if(e){const n=e.getChild(ke(t));i=fn(i,be(),n)}}}}}return i}function An(e,t,n,i,r){if(i||r){const s=wn(e.visibleWrites,t);if(!r&&bn(s))return n;if(r||null!=n||yn(s,be())){const s=function(e){return(e.visible||r)&&(!i||!~i.indexOf(e.writeId))&&(Me(e.path,t)||Me(t,e.path))};return Tn(On(e.allWrites,s,t),n||ft.EMPTY_NODE)}return null}{const i=vn(e.visibleWrites,t);if(null!=i)return i;{const i=wn(e.visibleWrites,t);if(bn(i))return n;if(null!=n||yn(i,be())){return Tn(i,n||ft.EMPTY_NODE)}return null}}}function Mn(e,t,n){let i=ft.EMPTY_NODE;const r=vn(e.visibleWrites,t);if(r)return r.isLeafNode()||r.forEachChild(at,(e,t)=>{i=i.updateImmediateChild(e,t)}),i;if(n){const r=wn(e.visibleWrites,t);return n.forEachChild(at,(e,t)=>{const n=Tn(wn(r,new we(e)),t);i=i.updateImmediateChild(e,n)}),Cn(r).forEach(e=>{i=i.updateImmediateChild(e.name,e.node)}),i}return Cn(wn(e.visibleWrites,t)).forEach(e=>{i=i.updateImmediateChild(e.name,e.node)}),i}function qn(e,t,n,i,r){(0,h.assert)(i||r,'Either existingEventSnap or existingServerSnap must exist');const s=xe(t,n);if(yn(e.visibleWrites,s))return null;{const t=wn(e.visibleWrites,s);return bn(t)?r.getChild(n):Tn(t,r.getChild(n))}}function Fn(e,t,n,i){const r=xe(t,n),s=vn(e.visibleWrites,r);if(null!=s)return s;if(i.isCompleteForChild(n)){return Tn(wn(e.visibleWrites,r),i.getNode().getImmediateChild(n))}return null}function Ln(e,t){return vn(e.visibleWrites,t)}function Wn(e,t,n,i,r,s,o){let a;const l=wn(e.visibleWrites,t),h=vn(l,be());if(null!=h)a=h;else{if(null==n)return[];a=Tn(l,n)}if(a=a.withIndex(o),a.isEmpty()||a.isLeafNode())return[];{const e=[],t=o.getCompare(),n=s?a.getReverseIteratorFrom(i,o):a.getIteratorFrom(i,o);let l=n.getNext();for(;l&&e.length<r;)0!==t(l,i)&&e.push(l),l=n.getNext();return e}}function jn(e,t,n,i){return An(e.writeTree,e.treePath,t,n,i)}function Un(e,t){return Mn(e.writeTree,e.treePath,t)}function Bn(e,t,n,i){return qn(e.writeTree,e.treePath,t,n,i)}function Vn(e,t){return Ln(e.writeTree,xe(e.treePath,t))}function Hn(e,t,n,i,r,s){return Wn(e.writeTree,e.treePath,t,n,i,r,s)}function zn(e,t,n){return Fn(e.writeTree,e.treePath,t,n)}function Yn(e,t){return Kn(xe(e.treePath,t),e.writeTree)}function Kn(e,t){return{treePath:e,writeTree:t}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Qn{constructor(){this.changeMap=new Map}trackChildChange(e){const t=e.type,n=e.childName;(0,h.assert)("child_added"===t||"child_changed"===t||"child_removed"===t,'Only child changes supported for tracking'),(0,h.assert)('.priority'!==n,'Only non-priority child changes can be tracked.');const i=this.changeMap.get(n);if(i){const r=i.type;if("child_added"===t&&"child_removed"===r)this.changeMap.set(n,It(n,e.snapshotNode,i.snapshotNode));else if("child_removed"===t&&"child_added"===r)this.changeMap.delete(n);else if("child_removed"===t&&"child_changed"===r)this.changeMap.set(n,Tt(n,i.oldSnap));else if("child_changed"===t&&"child_added"===r)this.changeMap.set(n,bt(n,e.snapshotNode));else{if("child_changed"!==t||"child_changed"!==r)throw(0,h.assertionError)('Illegal combination of changes: '+e+' occurred after '+i);this.changeMap.set(n,It(n,e.snapshotNode,i.oldSnap))}}else this.changeMap.set(n,e)}getChanges(){return Array.from(this.changeMap.values())}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Gn=new class{getCompleteChild(e){return null}getChildAfterChild(e,t,n){return null}};class $n{constructor(e,t,n=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=n}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const t=null!=this.optCompleteServerCache_?new Zt(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return zn(this.writes_,e,t)}}getChildAfterChild(e,t,n){const i=null!=this.optCompleteServerCache_?this.optCompleteServerCache_:cn(this.viewCache_),r=Hn(this.writes_,i,t,1,n,e);return 0===r.length?null:r[0]}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Xn(e){return{filter:e}}function Jn(e,t,n,i,r){const s=new Qn;let o,a;if(n.type===Kt.OVERWRITE){const l=n;l.source.fromUser?o=ni(e,t,l.path,l.snap,i,r,s):((0,h.assert)(l.source.fromServer,'Unknown source.'),a=l.source.tagged||t.serverCache.isFiltered()&&!Re(l.path),o=ti(e,t,l.path,l.snap,i,r,a,s))}else if(n.type===Kt.MERGE){const l=n;l.source.fromUser?o=ri(e,t,l.path,l.children,i,r,s):((0,h.assert)(l.source.fromServer,'Unknown source.'),a=l.source.tagged||t.serverCache.isFiltered(),o=oi(e,t,l.path,l.children,i,r,a,s))}else if(n.type===Kt.ACK_USER_WRITE){const a=n;o=a.revert?hi(e,t,a.path,i,r,s):ai(e,t,a.path,a.affectedTree,i,r,s)}else{if(n.type!==Kt.LISTEN_COMPLETE)throw(0,h.assertionError)('Unknown operation type: '+n.type);o=li(e,t,n.path,i,s)}const l=s.getChanges();return Zn(t,o,l),{viewCache:o,changes:l}}function Zn(e,t,n){const i=t.eventCache;if(i.isFullyInitialized()){const r=i.getNode().isLeafNode()||i.getNode().isEmpty(),s=hn(e);(n.length>0||!e.eventCache.isFullyInitialized()||r&&!i.getNode().equals(s)||!i.getNode().getPriority().equals(s.getPriority()))&&n.push(wt(hn(t)))}}function ei(e,t,n,i,r,s){const o=t.eventCache;if(null!=Vn(i,n))return t;{let a,l;if(Re(n))if((0,h.assert)(t.serverCache.isFullyInitialized(),'If change path is empty, we must have complete server data'),t.serverCache.isFiltered()){const n=cn(t),r=Un(i,n instanceof ft?n:ft.EMPTY_NODE);a=e.filter.updateFullNode(t.eventCache.getNode(),r,s)}else{const n=jn(i,cn(t));a=e.filter.updateFullNode(t.eventCache.getNode(),n,s)}else{const c=Te(n);if('.priority'===c){(0,h.assert)(1===Ie(n),"Can't have a priority with additional path components");const r=o.getNode();l=t.serverCache.getNode();const s=Bn(i,n,r,l);a=null!=s?e.filter.updatePriority(r,s):o.getNode()}else{const h=ke(n);let u;if(o.isCompleteForChild(c)){l=t.serverCache.getNode();const e=Bn(i,n,o.getNode(),l);u=null!=e?o.getNode().getImmediateChild(c).updateChild(h,e):o.getNode().getImmediateChild(c)}else u=zn(i,c,t.serverCache);a=null!=u?e.filter.updateChild(o.getNode(),c,u,h,r,s):o.getNode()}}return an(t,a,o.isFullyInitialized()||Re(n),e.filter.filtersNodes())}}function ti(e,t,n,i,r,s,o,a){const l=t.serverCache;let h;const c=o?e.filter:e.filter.getIndexedFilter();if(Re(n))h=c.updateFullNode(l.getNode(),i,null);else if(c.filtersNodes()&&!l.isFiltered()){const e=l.getNode().updateChild(n,i);h=c.updateFullNode(l.getNode(),e,null)}else{const e=Te(n);if(!l.isCompleteForPath(n)&&Ie(n)>1)return t;const r=ke(n),s=l.getNode().getImmediateChild(e).updateChild(r,i);h='.priority'===e?c.updatePriority(l.getNode(),s):c.updateChild(l.getNode(),e,s,r,Gn,null)}const u=ln(t,h,l.isFullyInitialized()||Re(n),c.filtersNodes());return ei(e,u,n,r,new $n(r,u,s),a)}function ni(e,t,n,i,r,s,o){const a=t.eventCache;let l,h;const c=new $n(r,t,s);if(Re(n))h=e.filter.updateFullNode(t.eventCache.getNode(),i,o),l=an(t,h,!0,e.filter.filtersNodes());else{const r=Te(n);if('.priority'===r)h=e.filter.updatePriority(t.eventCache.getNode(),i),l=an(t,h,a.isFullyInitialized(),a.isFiltered());else{const s=ke(n),h=a.getNode().getImmediateChild(r);let u;if(Re(s))u=i;else{const e=c.getCompleteChild(r);u=null!=e?'.priority'===Pe(s)&&e.getChild(Ne(s)).isEmpty()?e:e.updateChild(s,i):ft.EMPTY_NODE}if(h.equals(u))l=t;else{l=an(t,e.filter.updateChild(a.getNode(),r,u,s,c,o),a.isFullyInitialized(),e.filter.filtersNodes())}}}return l}function ii(e,t){return e.eventCache.isCompleteForChild(t)}function ri(e,t,n,i,r,s,o){let a=t;return i.foreach((i,l)=>{const h=xe(n,i);ii(t,Te(h))&&(a=ni(e,a,h,l,r,s,o))}),i.foreach((i,l)=>{const h=xe(n,i);ii(t,Te(h))||(a=ni(e,a,h,l,r,s,o))}),a}function si(e,t,n){return n.foreach((e,n)=>{t=t.updateChild(e,n)}),t}function oi(e,t,n,i,r,s,o,a){if(t.serverCache.getNode().isEmpty()&&!t.serverCache.isFullyInitialized())return t;let l,h=t;l=Re(n)?i:new pn(null).setTree(n,i);const c=t.serverCache.getNode();return l.children.inorderTraversal((n,i)=>{if(c.hasChild(n)){const l=si(0,t.serverCache.getNode().getImmediateChild(n),i);h=ti(e,h,new we(n),l,r,s,o,a)}}),l.children.inorderTraversal((n,i)=>{const l=!t.serverCache.isCompleteForChild(n)&&null===i.value;if(!c.hasChild(n)&&!l){const l=si(0,t.serverCache.getNode().getImmediateChild(n),i);h=ti(e,h,new we(n),l,r,s,o,a)}}),h}function ai(e,t,n,i,r,s,o){if(null!=Vn(r,n))return t;const a=t.serverCache.isFiltered(),l=t.serverCache;if(null!=i.value){if(Re(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return ti(e,t,n,l.getNode().getChild(n),r,s,a,o);if(Re(n)){let i=new pn(null);return l.getNode().forEachChild(Qe,(e,t)=>{i=i.set(new we(e),t)}),oi(e,t,n,i,r,s,a,o)}return t}{let h=new pn(null);return i.foreach((e,t)=>{const i=xe(n,e);l.isCompleteForPath(i)&&(h=h.set(e,l.getNode().getChild(i)))}),oi(e,t,n,h,r,s,a,o)}}function li(e,t,n,i,r){const s=t.serverCache;return ei(e,ln(t,s.getNode(),s.isFullyInitialized()||Re(n),s.isFiltered()),n,i,Gn,r)}function hi(e,t,n,i,r,s){let o;if(null!=Vn(i,n))return t;{const a=new $n(i,t,r),l=t.eventCache.getNode();let c;if(Re(n)||'.priority'===Te(n)){let n;if(t.serverCache.isFullyInitialized())n=jn(i,cn(t));else{const e=t.serverCache.getNode();(0,h.assert)(e instanceof ft,'serverChildren would be complete if leaf node'),n=Un(i,e)}c=e.filter.updateFullNode(l,n,s)}else{const r=Te(n);let h=zn(i,r,t.serverCache);null==h&&t.serverCache.isCompleteForChild(r)&&(h=l.getImmediateChild(r)),c=null!=h?e.filter.updateChild(l,r,h,ke(n),a,s):t.eventCache.getNode().hasChild(r)?e.filter.updateChild(l,r,ft.EMPTY_NODE,ke(n),a,s):l,c.isEmpty()&&t.serverCache.isFullyInitialized()&&(o=jn(i,cn(t)),o.isLeafNode()&&(c=e.filter.updateFullNode(c,o,s)))}return o=t.serverCache.isFullyInitialized()||null!=Vn(i,be()),an(t,c,o,e.filter.filtersNodes())}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ci{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const n=this.query_._queryParams,i=new kt(n.getIndex()),r=(s=n).loadsAllData()?new kt(s.getIndex()):s.hasLimit()?new Et(s):new Pt(s);var s;this.processor_=Xn(r);const o=t.serverCache,a=t.eventCache,l=i.updateFullNode(ft.EMPTY_NODE,o.getNode(),null),h=r.updateFullNode(ft.EMPTY_NODE,a.getNode(),null),c=new Zt(l,o.isFullyInitialized(),i.filtersNodes()),u=new Zt(h,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=on(u,c),this.eventGenerator_=new en(this.query_)}get query(){return this.query_}}function ui(e){return e.viewCache_.serverCache.getNode()}function di(e){return hn(e.viewCache_)}function pi(e,t){const n=cn(e.viewCache_);return n&&(e.query._queryParams.loadsAllData()||!Re(t)&&!n.getImmediateChild(Te(t)).isEmpty())?n.getChild(t):null}function _i(e){return 0===e.eventRegistrations_.length}function fi(e,t){e.eventRegistrations_.push(t)}function mi(e,t,n){const i=[];if(n){(0,h.assert)(null==t,'A cancel should cancel all event registrations.');const r=e.query._path;e.eventRegistrations_.forEach(e=>{const t=e.createCancelEvent(n,r);t&&i.push(t)})}if(t){let n=[];for(let i=0;i<e.eventRegistrations_.length;++i){const r=e.eventRegistrations_[i];if(r.matches(t)){if(t.hasAnyCallback()){n=n.concat(e.eventRegistrations_.slice(i+1));break}}else n.push(r)}e.eventRegistrations_=n}else e.eventRegistrations_=[];return i}function gi(e,t,n,i){t.type===Kt.MERGE&&null!==t.source.queryId&&((0,h.assert)(cn(e.viewCache_),'We should always have a full cache before handling merges'),(0,h.assert)(hn(e.viewCache_),'Missing event cache, even though we have a server cache'));const r=e.viewCache_,s=Jn(e.processor_,r,t,n,i);var o,a;return o=e.processor_,a=s.viewCache,(0,h.assert)(a.eventCache.getNode().isIndexed(o.filter.getIndex()),'Event snap not indexed'),(0,h.assert)(a.serverCache.getNode().isIndexed(o.filter.getIndex()),'Server snap not indexed'),(0,h.assert)(s.viewCache.serverCache.isFullyInitialized()||!r.serverCache.isFullyInitialized(),'Once a server snap is complete, it should never go back'),e.viewCache_=s.viewCache,vi(e,s.changes,s.viewCache.eventCache.getNode(),null)}function yi(e,t){const n=e.viewCache_.eventCache,i=[];if(!n.getNode().isLeafNode()){n.getNode().forEachChild(at,(e,t)=>{i.push(bt(e,t))})}return n.isFullyInitialized()&&i.push(wt(n.getNode())),vi(e,i,n.getNode(),t)}function vi(e,t,n,i){const r=i?[i]:e.eventRegistrations_;return tn(e.eventGenerator_,t,n,r)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let Ci,wi;class bi{constructor(){this.views=new Map}}function Ti(e,t,n,i){const r=t.source.queryId;if(null!==r){const s=e.views.get(r);return(0,h.assert)(null!=s,'SyncTree gave us an op for an invalid query.'),gi(s,t,n,i)}{let r=[];for(const s of e.views.values())r=r.concat(gi(s,t,n,i));return r}}function Ii(e,t,n,i,r){const s=t._queryIdentifier,o=e.views.get(s);if(!o){let e=jn(n,r?i:null),s=!1;e?s=!0:i instanceof ft?(e=Un(n,i),s=!1):(e=ft.EMPTY_NODE,s=!1);const o=on(new Zt(e,s,!1),new Zt(i,r,!1));return new ci(t,o)}return o}function ki(e,t,n,i,r,s){const o=Ii(e,t,i,r,s);return e.views.has(t._queryIdentifier)||e.views.set(t._queryIdentifier,o),fi(o,n),yi(o,n)}function Pi(e,t,n,i){const r=t._queryIdentifier,s=[];let o=[];const a=Ri(e);if('default'===r)for(const[t,r]of e.views.entries())o=o.concat(mi(r,n,i)),_i(r)&&(e.views.delete(t),r.query._queryParams.loadsAllData()||s.push(r.query));else{const t=e.views.get(r);t&&(o=o.concat(mi(t,n,i)),_i(t)&&(e.views.delete(r),t.query._queryParams.loadsAllData()||s.push(t.query)))}return a&&!Ri(e)&&s.push(new((0,h.assert)(Ci,'Reference.ts has not been loaded'),Ci)(t._repo,t._path)),{removed:s,events:o}}function Ei(e){const t=[];for(const n of e.views.values())n.query._queryParams.loadsAllData()||t.push(n);return t}function Si(e,t){let n=null;for(const i of e.views.values())n=n||pi(i,t);return n}function Ni(e,t){if(t._queryParams.loadsAllData())return Di(e);{const n=t._queryIdentifier;return e.views.get(n)}}function xi(e,t){return null!=Ni(e,t)}function Ri(e){return null!=Di(e)}function Di(e){for(const t of e.views.values())if(t.query._queryParams.loadsAllData())return t;return null}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let Oi=1;class Ai{constructor(e){this.listenProvider_=e,this.syncPointTree_=new pn(null),this.pendingWriteTree_={visibleWrites:_n.empty(),allWrites:[],lastWriteId:-1},this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Mi(e,t,n,i,r){return Pn(e.pendingWriteTree_,t,n,i,r),r?Qi(e,new Xt({fromUser:!0,fromServer:!1,queryId:null,tagged:!1},t,n)):[]}function qi(e,t,n,i){En(e.pendingWriteTree_,t,n,i);const r=pn.fromObject(n);return Qi(e,new Jt({fromUser:!0,fromServer:!1,queryId:null,tagged:!1},t,r))}function Fi(e,t,n=!1){const i=Sn(e.pendingWriteTree_,t);if(Nn(e.pendingWriteTree_,t)){let t=new pn(null);return null!=i.snap?t=t.set(be(),!0):U(i.children,e=>{t=t.set(new we(e),!0)}),Qi(e,new Gt(i.path,t,n))}return[]}function Li(e,t,n){return Qi(e,new Xt({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t,n))}function Wi(e,t,n){const i=pn.fromObject(n);return Qi(e,new Jt({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t,i))}function ji(e,t){return Qi(e,new $t({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t))}function Ui(e,t,n){const i=er(e,n);if(i){const n=tr(i),r=n.path,s=n.queryId,o=De(r,t);return nr(e,r,new $t(Qt(s),o))}return[]}function Bi(e,t,n,i,r=!1){const s=t._path,o=e.syncPointTree_.get(s);let a=[];if(o&&('default'===t._queryIdentifier||xi(o,t))){const l=Pi(o,t,n,i);0===o.views.size&&(e.syncPointTree_=e.syncPointTree_.remove(s));const h=l.removed;if(a=l.events,!r){const n=-1!==h.findIndex(e=>e._queryParams.loadsAllData()),r=e.syncPointTree_.findOnPath(s,(e,t)=>Ri(t));if(n&&!r){const t=e.syncPointTree_.subtree(s);if(!t.isEmpty()){const n=ir(t);for(let t=0;t<n.length;++t){const i=n[t],r=i.query,s=Xi(e,i);e.listenProvider_.startListening(rr(r),Ji(e,r),s.hashFn,s.onComplete)}}}if(!r&&h.length>0&&!i)if(n){const n=null;e.listenProvider_.stopListening(rr(t),n)}else h.forEach(t=>{const n=e.queryToTagMap.get(Zi(t));e.listenProvider_.stopListening(rr(t),n)})}sr(e,h)}return a}function Vi(e,t,n,i){const r=er(e,i);if(null!=r){const i=tr(r),s=i.path,o=i.queryId,a=De(s,t);return nr(e,s,new Xt(Qt(o),a,n))}return[]}function Hi(e,t,n,i){const r=er(e,i);if(r){const i=tr(r),s=i.path,o=i.queryId,a=De(s,t),l=pn.fromObject(n);return nr(e,s,new Jt(Qt(o),a,l))}return[]}function zi(e,t,n,i=!1){const r=t._path;let s=null,o=!1;e.syncPointTree_.foreachOnPath(r,(e,t)=>{const n=De(e,r);s=s||Si(t,n),o=o||Ri(t)});let a,l=e.syncPointTree_.get(r);if(l?(o=o||Ri(l),s=s||Si(l,be())):(l=new bi,e.syncPointTree_=e.syncPointTree_.set(r,l)),null!=s)a=!0;else{a=!1,s=ft.EMPTY_NODE;e.syncPointTree_.subtree(r).foreachChild((e,t)=>{const n=Si(t,be());n&&(s=s.updateImmediateChild(e,n))})}const c=xi(l,t);if(!c&&!t._queryParams.loadsAllData()){const n=Zi(t);(0,h.assert)(!e.queryToTagMap.has(n),'View does not exist, but we have a tag');const i=Oi++;e.queryToTagMap.set(n,i),e.tagToQueryMap.set(i,n)}let u=ki(l,t,n,kn(e.pendingWriteTree_,r),s,a);if(!c&&!o&&!i){const n=Ni(l,t);u=u.concat(or(e,t,n))}return u}function Yi(e,t,n){const i=e.pendingWriteTree_,r=e.syncPointTree_.findOnPath(t,(e,n)=>{const i=Si(n,De(e,t));if(i)return i});return An(i,t,r,n,!0)}function Ki(e,t){const n=t._path;let i=null;e.syncPointTree_.foreachOnPath(n,(e,t)=>{const r=De(e,n);i=i||Si(t,r)});let r=e.syncPointTree_.get(n);r?i=i||Si(r,be()):(r=new bi,e.syncPointTree_=e.syncPointTree_.set(n,r));const s=null!=i,o=s?new Zt(i,!0,!1):null;return di(Ii(r,t,kn(e.pendingWriteTree_,t._path),s?o.getNode():ft.EMPTY_NODE,s))}function Qi(e,t){return Gi(t,e.syncPointTree_,null,kn(e.pendingWriteTree_,be()))}function Gi(e,t,n,i){if(Re(e.path))return $i(e,t,n,i);{const r=t.get(be());null==n&&null!=r&&(n=Si(r,be()));let s=[];const o=Te(e.path),a=e.operationForChild(o),l=t.children.get(o);if(l&&a){const e=n?n.getImmediateChild(o):null,t=Yn(i,o);s=s.concat(Gi(a,l,e,t))}return r&&(s=s.concat(Ti(r,e,i,n))),s}}function $i(e,t,n,i){const r=t.get(be());null==n&&null!=r&&(n=Si(r,be()));let s=[];return t.children.inorderTraversal((t,r)=>{const o=n?n.getImmediateChild(t):null,a=Yn(i,t),l=e.operationForChild(t);l&&(s=s.concat($i(l,r,o,a)))}),r&&(s=s.concat(Ti(r,e,i,n))),s}function Xi(e,t){const n=t.query,i=Ji(e,n);return{hashFn:()=>(ui(t)||ft.EMPTY_NODE).hash(),onComplete:t=>{if('ok'===t)return i?Ui(e,n._path,i):ji(e,n._path);{const i=V(t,n);return Bi(e,n,null,i)}}}}function Ji(e,t){const n=Zi(t);return e.queryToTagMap.get(n)}function Zi(e){return e._path.toString()+'$'+e._queryIdentifier}function er(e,t){return e.tagToQueryMap.get(t)}function tr(e){const t=e.indexOf('$');return(0,h.assert)(-1!==t&&t<e.length-1,'Bad queryKey.'),{queryId:e.substr(t+1),path:new we(e.substr(0,t))}}function nr(e,t,n){const i=e.syncPointTree_.get(t);(0,h.assert)(i,"Missing sync point for query tag that we're tracking");return Ti(i,n,kn(e.pendingWriteTree_,t),null)}function ir(e){return e.fold((e,t,n)=>{if(t&&Ri(t)){return[Di(t)]}{let e=[];return t&&(e=Ei(t)),U(n,(t,n)=>{e=e.concat(n)}),e}})}function rr(e){return e._queryParams.loadsAllData()&&!e._queryParams.isDefault()?new((0,h.assert)(wi,'Reference.ts has not been loaded'),wi)(e._repo,e._path):e}function sr(e,t){for(let n=0;n<t.length;++n){const i=t[n];if(!i._queryParams.loadsAllData()){const t=Zi(i),n=e.queryToTagMap.get(t);e.queryToTagMap.delete(t),e.tagToQueryMap.delete(n)}}}function or(e,t,n){const i=t._path,r=Ji(e,t),s=Xi(e,n),o=e.listenProvider_.startListening(rr(t),r,s.hashFn,s.onComplete),a=e.syncPointTree_.subtree(i);if(r)(0,h.assert)(!Ri(a.value),"If we're adding a query, it shouldn't be shadowed");else{const t=a.fold((e,t,n)=>{if(!Re(e)&&t&&Ri(t))return[Di(t).query];{let e=[];return t&&(e=e.concat(Ei(t).map(e=>e.query))),U(n,(t,n)=>{e=e.concat(n)}),e}});for(let n=0;n<t.length;++n){const i=t[n];e.listenProvider_.stopListening(rr(i),Ji(e,i))}}return o}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ar{constructor(e){this.node_=e}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new ar(t)}node(){return this.node_}}class lr{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){const t=xe(this.path_,e);return new lr(this.syncTree_,t)}node(){return Yi(this.syncTree_,this.path_)}}const hr=function(e){return(e=e||{}).timestamp=e.timestamp||(new Date).getTime(),e},cr=function(e,t,n){return e&&'object'==typeof e?((0,h.assert)('.sv'in e,'Unexpected leaf node or priority contents'),'string'==typeof e['.sv']?ur(e['.sv'],t,n):'object'==typeof e['.sv']?dr(e['.sv'],t):void(0,h.assert)(!1,'Unexpected server value: '+JSON.stringify(e,null,2))):e},ur=function(e,t,n){if('timestamp'===e)return n.timestamp;(0,h.assert)(!1,'Unexpected server value: '+e)},dr=function(e,t,n){e.hasOwnProperty('increment')||(0,h.assert)(!1,'Unexpected server value: '+JSON.stringify(e,null,2));const i=e.increment;'number'!=typeof i&&(0,h.assert)(!1,'Unexpected increment value: '+i);const r=t.node();if((0,h.assert)(null!=r,'Expected ChildrenNode.EMPTY_NODE for nulls'),!r.isLeafNode())return i;const s=r.getValue();return'number'!=typeof s?i:s+i},pr=function(e,t,n,i){return fr(t,new lr(n,e),i)},_r=function(e,t,n){return fr(e,new ar(t),n)};function fr(e,t,n){const i=e.getPriority().val(),r=cr(i,t.getImmediateChild('.priority'),n);let s;if(e.isLeafNode()){const i=e,s=cr(i.getValue(),t,n);return s!==i.getValue()||r!==i.getPriority().val()?new ot(s,yt(r)):e}{const i=e;return s=i,r!==i.getPriority().val()&&(s=s.updatePriority(new ot(r))),i.forEachChild(at,(e,i)=>{const r=fr(i,t.getImmediateChild(e),n);r!==i&&(s=s.updateImmediateChild(e,r))}),s}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class mr{constructor(e="",t=null,n={children:{},childCount:0}){this.name=e,this.parent=t,this.node=n}}function gr(e,t){let n=t instanceof we?t:new we(t),i=e,r=Te(n);for(;null!==r;){const e=(0,h.safeGet)(i.node.children,r)||{children:{},childCount:0};i=new mr(r,i,e),n=ke(n),r=Te(n)}return i}function yr(e){return e.node.value}function vr(e,t){e.node.value=t,Pr(e)}function Cr(e){return e.node.childCount>0}function wr(e){return void 0===yr(e)&&!Cr(e)}function br(e,t){U(e.node.children,(n,i)=>{t(new mr(n,e,i))})}function Tr(e,t,n,i){n&&t(e),br(e,e=>{Tr(e,t,!0)})}function Ir(e,t,n){let i=e.parent;for(;null!==i;){if(t(i))return!0;i=i.parent}return!1}function kr(e){return new we(null===e.parent?e.name:kr(e.parent)+'/'+e.name)}function Pr(e){null!==e.parent&&Er(e.parent,e.name,e)}function Er(e,t,n){const i=wr(n),r=(0,h.contains)(e.node.children,t);i&&r?(delete e.node.children[t],e.node.childCount--,Pr(e)):i||r||(e.node.children[t]=n.node,e.node.childCount++,Pr(e))}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Sr=/[\[\].#$\/\u0000-\u001F\u007F]/,Nr=/[\[\].#$\u0000-\u001F\u007F]/,xr=10485760,Rr=function(e){return'string'==typeof e&&0!==e.length&&!Sr.test(e)},Dr=function(e){return'string'==typeof e&&0!==e.length&&!Nr.test(e)},Or=function(e){return e&&(e=e.replace(/^\/*\.info(\/|$)/,'/')),Dr(e)},Ar=function(e){return null===e||'string'==typeof e||'number'==typeof e&&!D(e)||e&&'object'==typeof e&&(0,h.contains)(e,'.sv')},Mr=function(e,t,n,i){i&&void 0===t||qr((0,h.errorPrefix)(e,'value'),t,n)},qr=function(e,t,n){const i=n instanceof we?new qe(n,e):n;if(void 0===t)throw new Error(e+'contains undefined '+je(i));if('function'==typeof t)throw new Error(e+'contains a function '+je(i)+' with contents = '+t.toString());if(D(t))throw new Error(e+'contains '+t.toString()+' '+je(i));if('string'==typeof t&&t.length>3495253.3333333335&&(0,h.stringLength)(t)>xr)throw new Error(e+'contains a string greater than '+xr+' utf8 bytes '+je(i)+" ('"+t.substring(0,50)+"...')");if(t&&'object'==typeof t){let n=!1,r=!1;if(U(t,(t,s)=>{if('.value'===t)n=!0;else if('.priority'!==t&&'.sv'!==t&&(r=!0,!Rr(t)))throw new Error(e+' contains an invalid key ('+t+') '+je(i)+".  Keys must be non-empty strings and can't contain \".\", \"#\", \"$\", \"/\", \"[\", or \"]\"");Fe(i,t),qr(e,s,i),Le(i)}),n&&r)throw new Error(e+' contains ".value" child '+je(i)+' in addition to actual children.')}},Fr=function(e,t){let n,i;for(n=0;n<t.length;n++){i=t[n];const r=Se(i);for(let t=0;t<r.length;t++)if('.priority'===r[t]&&t===r.length-1);else if(!Rr(r[t]))throw new Error(e+'contains an invalid key ('+r[t]+') in path '+i.toString()+". Keys must be non-empty strings and can't contain \".\", \"#\", \"$\", \"/\", \"[\", or \"]\"")}t.sort(Oe);let r=null;for(n=0;n<t.length;n++){if(i=t[n],null!==r&&Me(r,i))throw new Error(e+'contains a path '+r.toString()+' that is ancestor of another path '+i.toString());r=i}},Lr=function(e,t,n,i){const r=(0,h.errorPrefix)(e,'values');if(!t||'object'!=typeof t||Array.isArray(t))throw new Error(r+' must be an object containing the children to replace.');const s=[];U(t,(e,t)=>{const i=new we(e);if(qr(r,t,xe(n,i)),'.priority'===Pe(i)&&!Ar(t))throw new Error(r+"contains an invalid value for '"+i.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");s.push(i)}),Fr(r,s)},Wr=function(e,t,n){if(D(t))throw new Error((0,h.errorPrefix)(e,'priority')+'is '+t.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Ar(t))throw new Error((0,h.errorPrefix)(e,'priority')+"must be a valid Firebase priority (a string, finite number, server value, or null).")},jr=function(e,t,n,i){if(void 0!==n&&!Rr(n))throw new Error((0,h.errorPrefix)(e,t)+'was an invalid key = "'+n+"\".  Firebase keys must be non-empty strings and can't contain \".\", \"#\", \"$\", \"/\", \"[\", or \"]\").")},Ur=function(e,t,n,i){if(!(i&&void 0===n||Dr(n)))throw new Error((0,h.errorPrefix)(e,t)+'was an invalid path = "'+n+"\". Paths must be non-empty strings and can't contain \".\", \"#\", \"$\", \"[\", or \"]\"")},Br=function(e,t,n,i){n&&(n=n.replace(/^\/*\.info(\/|$)/,'/')),Ur(e,t,n,i)},Vr=function(e,t){if('.info'===Te(t))throw new Error(e+" failed = Can't modify data under /.info/")},Hr=function(e,t){const n=t.path.toString();if('string'!=typeof t.repoInfo.host||0===t.repoInfo.host.length||!Rr(t.repoInfo.namespace)&&'localhost'!==t.repoInfo.host.split(':')[0]||0!==n.length&&!Or(n))throw new Error((0,h.errorPrefix)(e,'url')+"must be a valid firebase URL and the path can't contain \".\", \"#\", \"$\", \"[\", or \"]\".")};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class zr{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function Yr(e,t){let n=null;for(let i=0;i<t.length;i++){const r=t[i],s=r.getPath();null===n||Ae(s,n.path)||(e.eventLists_.push(n),n=null),null===n&&(n={events:[],path:s}),n.events.push(r)}n&&e.eventLists_.push(n)}function Kr(e,t,n){Yr(e,n),Gr(e,e=>Ae(e,t))}function Qr(e,t,n){Yr(e,n),Gr(e,e=>Me(e,t)||Me(t,e))}function Gr(e,t){e.recursionDepth_++;let n=!0;for(let i=0;i<e.eventLists_.length;i++){const r=e.eventLists_[i];if(r){t(r.path)?($r(e.eventLists_[i]),e.eventLists_[i]=null):n=!1}}n&&(e.eventLists_=[]),e.recursionDepth_--}function $r(e){for(let t=0;t<e.events.length;t++){const n=e.events[t];if(null!==n){e.events[t]=null;const i=n.getEventRunner();I&&E('event: '+n.toString()),Y(i)}}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Xr='repo_interrupt',Jr=25;class Zr{constructor(e,t,n,i){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=n,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new zr,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=jt(),this.transactionQueueTree_=new mr,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?'https://':'http://')+this.repoInfo_.host}}function es(e,t,n){if(e.stats_=le(e.repoInfo_),e.forceRestClient_||('object'==typeof window&&window.navigator&&window.navigator.userAgent||'').search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0)e.server_=new Lt(e.repoInfo_,(t,n,i,r)=>{is(e,t,n,i,r)},e.authTokenProvider_,e.appCheckProvider_),setTimeout(()=>rs(e,!0),0);else{if(null!=n){if('object'!=typeof n)throw new Error('Only objects are supported for option databaseAuthVariableOverride');try{(0,h.stringify)(n)}catch(e){throw new Error('Invalid authOverride provided: '+e)}}e.persistentConnection_=new Ve(e.repoInfo_,t,(t,n,i,r)=>{is(e,t,n,i,r)},t=>{rs(e,t)},t=>{ss(e,t)},e.authTokenProvider_,e.appCheckProvider_,n),e.server_=e.persistentConnection_}e.authTokenProvider_.addTokenChangeListener(t=>{e.server_.refreshAuthToken(t)}),e.appCheckProvider_.addTokenChangeListener(t=>{e.server_.refreshAppCheckToken(t.token)}),e.statsReporter_=he(e.repoInfo_,()=>new Yt(e.stats_,e.server_)),e.infoData_=new Wt,e.infoSyncTree_=new Ai({startListening:(t,n,i,r)=>{let s=[];const o=e.infoData_.getNode(t._path);return o.isEmpty()||(s=Li(e.infoSyncTree_,t._path,o),setTimeout(()=>{r('ok')},0)),s},stopListening:()=>{}}),os(e,'connected',!1),e.serverSyncTree_=new Ai({startListening:(t,n,i,r)=>(e.server_.listen(t,i,n,(n,i)=>{const s=r(n,i);Qr(e.eventQueue_,t._path,s)}),[]),stopListening:(t,n)=>{e.server_.unlisten(t,n)}})}function ts(e){const t=e.infoData_.getNode(new we('.info/serverTimeOffset')).val()||0;return(new Date).getTime()+t}function ns(e){return hr({timestamp:ts(e)})}function is(e,t,n,i,r){e.dataUpdateCount++;const s=new we(t);n=e.interceptServerDataCallback_?e.interceptServerDataCallback_(t,n):n;let o=[];if(r)if(i){const t=(0,h.map)(n,e=>yt(e));o=Hi(e.serverSyncTree_,s,t,r)}else{const t=yt(n);o=Vi(e.serverSyncTree_,s,t,r)}else if(i){const t=(0,h.map)(n,e=>yt(e));o=Wi(e.serverSyncTree_,s,t)}else{const t=yt(n);o=Li(e.serverSyncTree_,s,t)}let a=s;o.length>0&&(a=Is(e,s)),Qr(e.eventQueue_,a,o)}function rs(e,t){os(e,'connected',t),!1===t&&us(e)}function ss(e,t){U(t,(t,n)=>{os(e,t,n)})}function os(e,t,n){const i=new we('/.info/'+t),r=yt(n);e.infoData_.updateSnapshot(i,r);const s=Li(e.infoSyncTree_,i,r);Qr(e.eventQueue_,i,s)}function as(e){return e.nextWriteId_++}function ls(e,t,n){const i=Ki(e.serverSyncTree_,t);return null!=i?Promise.resolve(i):e.server_.get(t).then(i=>{const r=yt(i).withIndex(t._queryParams.getIndex());let s;if(zi(e.serverSyncTree_,t,n,!0),t._queryParams.loadsAllData())s=Li(e.serverSyncTree_,t._path,r);else{const n=Ji(e.serverSyncTree_,t);s=Vi(e.serverSyncTree_,t._path,r,n)}return Qr(e.eventQueue_,t._path,s),Bi(e.serverSyncTree_,t,n,null,!0),r},n=>(ys(e,'get for query '+(0,h.stringify)(t)+' failed: '+n),Promise.reject(new Error(n))))}function hs(e,t,n,i,r){ys(e,'set',{path:t.toString(),value:n,priority:i});const s=ns(e),o=yt(n,i),a=Yi(e.serverSyncTree_,t),l=_r(o,a,s),h=as(e),c=Mi(e.serverSyncTree_,t,l,h,!0);Yr(e.eventQueue_,c),e.server_.put(t.toString(),o.val(!0),(n,i)=>{const s='ok'===n;s||R('set at '+t+' failed: '+n);const o=Fi(e.serverSyncTree_,h,!s);Qr(e.eventQueue_,t,o),vs(e,r,n,i)});const u=xs(e,t);Is(e,u),Qr(e.eventQueue_,u,[])}function cs(e,t,n,i){ys(e,'update',{path:t.toString(),value:n});let r=!0;const s=ns(e),o={};if(U(n,(n,i)=>{r=!1,o[n]=pr(xe(t,n),yt(i),e.serverSyncTree_,s)}),r)E("update() called with empty data.  Don't do anything."),vs(e,i,'ok',void 0);else{const r=as(e),s=qi(e.serverSyncTree_,t,o,r);Yr(e.eventQueue_,s),e.server_.merge(t.toString(),n,(n,s)=>{const o='ok'===n;o||R('update at '+t+' failed: '+n);const a=Fi(e.serverSyncTree_,r,!o),l=a.length>0?Is(e,t):t;Qr(e.eventQueue_,l,a),vs(e,i,n,s)}),U(n,n=>{const i=xs(e,xe(t,n));Is(e,i)}),Qr(e.eventQueue_,t,[])}}function us(e){ys(e,'onDisconnectEvents');const t=ns(e),n=jt();Vt(e.onDisconnect_,be(),(i,r)=>{const s=pr(i,r,e.serverSyncTree_,t);Ut(n,i,s)});let i=[];Vt(n,be(),(t,n)=>{i=i.concat(Li(e.serverSyncTree_,t,n));const r=xs(e,t);Is(e,r)}),e.onDisconnect_=jt(),Qr(e.eventQueue_,be(),i)}function ds(e,t,n,i){const r=yt(n);e.server_.onDisconnectPut(t.toString(),r.val(!0),(n,s)=>{'ok'===n&&Ut(e.onDisconnect_,t,r),vs(e,i,n,s)})}function ps(e,t,n,i,r){const s=yt(n,i);e.server_.onDisconnectPut(t.toString(),s.val(!0),(n,i)=>{'ok'===n&&Ut(e.onDisconnect_,t,s),vs(e,r,n,i)})}function _s(e,t,n,i){if((0,h.isEmpty)(n))return E("onDisconnect().update() called with empty data.  Don't do anything."),void vs(e,i,'ok',void 0);e.server_.onDisconnectMerge(t.toString(),n,(r,s)=>{'ok'===r&&U(n,(n,i)=>{const r=yt(i);Ut(e.onDisconnect_,xe(t,n),r)}),vs(e,i,r,s)})}function fs(e,t,n){let i;i='.info'===Te(t._path)?zi(e.infoSyncTree_,t,n):zi(e.serverSyncTree_,t,n),Kr(e.eventQueue_,t._path,i)}function ms(e,t,n){let i;i='.info'===Te(t._path)?Bi(e.infoSyncTree_,t,n):Bi(e.serverSyncTree_,t,n),Kr(e.eventQueue_,t._path,i)}function gs(e){e.persistentConnection_&&e.persistentConnection_.interrupt(Xr)}function ys(e,...t){let n='';e.persistentConnection_&&(n=e.persistentConnection_.id+':'),E(n,...t)}function vs(e,t,n,i){t&&Y(()=>{if('ok'===n)t(null);else{const e=(n||'error').toUpperCase();let r=e;i&&(r+=': '+i);const s=new Error(r);s.code=e,t(s)}})}function Cs(e,t,n,i,r,s){ys(e,'transaction on '+t);const o={path:t,update:n,onComplete:i,status:null,order:w(),applyLocally:s,retryCount:0,unwatcher:r,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=ws(e,t,void 0);o.currentInputSnapshot=a;const l=o.update(a.val());if(void 0===l)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{qr('transaction failed: Data returned ',l,o.path),o.status=0;const n=gr(e.transactionQueueTree_,t),i=yr(n)||[];let r;if(i.push(o),vr(n,i),'object'==typeof l&&null!==l&&(0,h.contains)(l,'.priority'))r=(0,h.safeGet)(l,'.priority'),(0,h.assert)(Ar(r),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.");else{r=(Yi(e.serverSyncTree_,t)||ft.EMPTY_NODE).getPriority().val()}const s=ns(e),c=yt(l,r),u=_r(c,a,s);o.currentOutputSnapshotRaw=c,o.currentOutputSnapshotResolved=u,o.currentWriteId=as(e);const d=Mi(e.serverSyncTree_,t,u,o.currentWriteId,o.applyLocally);Qr(e.eventQueue_,t,d),bs(e,e.transactionQueueTree_)}}function ws(e,t,n){return Yi(e.serverSyncTree_,t,n)||ft.EMPTY_NODE}function bs(e,t=e.transactionQueueTree_){if(t||Ns(e,t),yr(t)){const n=Es(e,t);(0,h.assert)(n.length>0,'Sending zero length transaction queue');n.every(e=>0===e.status)&&Ts(e,kr(t),n)}else Cr(t)&&br(t,t=>{bs(e,t)})}function Ts(e,t,n){const i=n.map(e=>e.currentWriteId),r=ws(e,t,i);let s=r;const o=r.hash();for(let e=0;e<n.length;e++){const i=n[e];(0,h.assert)(0===i.status,'tryToSendTransactionQueue_: items in queue should all be run.'),i.status=1,i.retryCount++;const r=De(t,i.path);s=s.updateChild(r,i.currentOutputSnapshotRaw)}const a=s.val(!0),l=t;e.server_.put(l.toString(),a,i=>{ys(e,'transaction put response',{path:l.toString(),status:i});let r=[];if('ok'===i){const i=[];for(let t=0;t<n.length;t++)n[t].status=2,r=r.concat(Fi(e.serverSyncTree_,n[t].currentWriteId)),n[t].onComplete&&i.push(()=>n[t].onComplete(null,!0,n[t].currentOutputSnapshotResolved)),n[t].unwatcher();Ns(e,gr(e.transactionQueueTree_,t)),bs(e,e.transactionQueueTree_),Qr(e.eventQueue_,t,r);for(let e=0;e<i.length;e++)Y(i[e])}else{if('datastale'===i)for(let e=0;e<n.length;e++)3===n[e].status?n[e].status=4:n[e].status=0;else{R('transaction at '+l.toString()+' failed: '+i);for(let e=0;e<n.length;e++)n[e].status=4,n[e].abortReason=i}Is(e,t)}},o)}function Is(e,t){const n=Ps(e,t),i=kr(n);return ks(e,Es(e,n),i),i}function ks(e,t,n){if(0===t.length)return;const i=[];let r=[];const s=t.filter(e=>0===e.status).map(e=>e.currentWriteId);for(let o=0;o<t.length;o++){const a=t[o],l=De(n,a.path);let c,u=!1;if((0,h.assert)(null!==l,'rerunTransactionsUnderNode_: relativePath should not be null.'),4===a.status)u=!0,c=a.abortReason,r=r.concat(Fi(e.serverSyncTree_,a.currentWriteId,!0));else if(0===a.status)if(a.retryCount>=Jr)u=!0,c='maxretry',r=r.concat(Fi(e.serverSyncTree_,a.currentWriteId,!0));else{const n=ws(e,a.path,s);a.currentInputSnapshot=n;const i=t[o].update(n.val());if(void 0!==i){qr('transaction failed: Data returned ',i,a.path);let t=yt(i);'object'==typeof i&&null!=i&&(0,h.contains)(i,'.priority')||(t=t.updatePriority(n.getPriority()));const o=a.currentWriteId,l=ns(e),c=_r(t,n,l);a.currentOutputSnapshotRaw=t,a.currentOutputSnapshotResolved=c,a.currentWriteId=as(e),s.splice(s.indexOf(o),1),r=r.concat(Mi(e.serverSyncTree_,a.path,c,a.currentWriteId,a.applyLocally)),r=r.concat(Fi(e.serverSyncTree_,o,!0))}else u=!0,c='nodata',r=r.concat(Fi(e.serverSyncTree_,a.currentWriteId,!0))}Qr(e.eventQueue_,n,r),r=[],u&&(t[o].status=2,(function(e){setTimeout(e,Math.floor(0))})(t[o].unwatcher),t[o].onComplete&&('nodata'===c?i.push(()=>t[o].onComplete(null,!1,t[o].currentInputSnapshot)):i.push(()=>t[o].onComplete(new Error(c),!1,null))))}Ns(e,e.transactionQueueTree_);for(let e=0;e<i.length;e++)Y(i[e]);bs(e,e.transactionQueueTree_)}function Ps(e,t){let n,i=e.transactionQueueTree_;for(n=Te(t);null!==n&&void 0===yr(i);)i=gr(i,n),n=Te(t=ke(t));return i}function Es(e,t){const n=[];return Ss(e,t,n),n.sort((e,t)=>e.order-t.order),n}function Ss(e,t,n){const i=yr(t);if(i)for(let e=0;e<i.length;e++)n.push(i[e]);br(t,t=>{Ss(e,t,n)})}function Ns(e,t){const n=yr(t);if(n){let e=0;for(let t=0;t<n.length;t++)2!==n[t].status&&(n[e]=n[t],e++);n.length=e,vr(t,n.length>0?n:void 0)}br(t,t=>{Ns(e,t)})}function xs(e,t){const n=kr(Ps(e,t)),i=gr(e.transactionQueueTree_,t);return Ir(i,t=>{Rs(e,t)}),Rs(e,i),Tr(i,t=>{Rs(e,t)}),n}function Rs(e,t){const n=yr(t);if(n){const i=[];let r=[],s=-1;for(let t=0;t<n.length;t++)3===n[t].status?((0,h.assert)(s===t-1,'All SENT_NEEDS_ABORT items should be at beginning of queue.'),s=t):1===n[t].status?((0,h.assert)(s===t-1,'All SENT items should be at beginning of queue.'),s=t,n[t].status=3,n[t].abortReason='set'):((0,h.assert)(0===n[t].status,'Unexpected transaction status in abort'),n[t].unwatcher(),r=r.concat(Fi(e.serverSyncTree_,n[t].currentWriteId,!0)),n[t].onComplete&&i.push(n[t].onComplete.bind(null,new Error('set'),!1,null)));-1===s?vr(t,void 0):n.length=s+1,Qr(e.eventQueue_,kr(t),r);for(let e=0;e<i.length;e++)Y(i[e])}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ds(e){let t='';const n=e.split('/');for(let e=0;e<n.length;e++)if(n[e].length>0){let i=n[e];try{i=decodeURIComponent(i.replace(/\+/g,' '))}catch(e){}t+='/'+i}return t}function Os(e){const t={};'?'===e.charAt(0)&&(e=e.substring(1));for(const n of e.split('&')){if(0===n.length)continue;const i=n.split('=');2===i.length?t[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):R(`Invalid query segment '${n}' in query '${e}'`)}return t}const As=function(e,t){const n=Ms(e),i=n.namespace;'firebase.com'===n.domain&&x(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),i&&'undefined'!==i||'localhost'===n.domain||x('Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com'),n.secure||'undefined'!=typeof window&&window.location&&window.location.protocol&&-1!==window.location.protocol.indexOf('https:')&&R("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().");const r='ws'===n.scheme||'wss'===n.scheme;return{repoInfo:new ne(n.host,n.secure,i,r,t,'',i!==n.subdomain),path:new we(n.pathString)}},Ms=function(e){let t='',n='',i='',r='',s='',o=!0,a='https',l=443;if('string'==typeof e){let h=e.indexOf('//');h>=0&&(a=e.substring(0,h-1),e=e.substring(h+2));let c=e.indexOf('/');-1===c&&(c=e.length);let u=e.indexOf('?');-1===u&&(u=e.length),t=e.substring(0,Math.min(c,u)),c<u&&(r=Ds(e.substring(c,u)));const d=Os(e.substring(Math.min(e.length,u)));h=t.indexOf(':'),h>=0?(o='https'===a||'wss'===a,l=parseInt(t.substring(h+1),10)):h=t.length;const p=t.slice(0,h);if('localhost'===p.toLowerCase())n='localhost';else if(p.split('.').length<=2)n=p;else{const e=t.indexOf('.');i=t.substring(0,e).toLowerCase(),n=t.substring(e+1),s=i}'ns'in d&&(s=d.ns)}return{host:t,port:l,domain:n,subdomain:i,secure:o,scheme:a,pathString:r,namespace:s}},qs='-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz',Fs=(function(){let e=0;const t=[];return function(n){const i=n===e;let r;e=n;const s=new Array(8);for(r=7;r>=0;r--)s[r]=qs.charAt(n%64),n=Math.floor(n/64);(0,h.assert)(0===n,'Cannot push at time == 0');let o=s.join('');if(i){for(r=11;r>=0&&63===t[r];r--)t[r]=0;t[r]++}else for(r=0;r<12;r++)t[r]=Math.floor(64*Math.random());for(r=0;r<12;r++)o+=qs.charAt(t[r]);return(0,h.assert)(20===o.length,'nextPushId: Length should be 20.'),o}})();
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Ls{constructor(e,t,n,i){this.eventType=e,this.eventRegistration=t,this.snapshot=n,this.prevName=i}getPath(){const e=this.snapshot.ref;return'value'===this.eventType?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+':'+this.eventType+':'+(0,h.stringify)(this.snapshot.exportVal())}}class Ws{constructor(e,t,n){this.eventRegistration=e,this.error=t,this.path=n}getPath(){return this.path}getEventType(){return'cancel'}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+':cancel'}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class js{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return(0,h.assert)(this.hasCancelCallback,'Raising a cancel event on a listener with no cancel callback'),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||void 0!==this.snapshotCallback.userCallback&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Us{constructor(e,t){this._repo=e,this._path=t}cancel(){const e=new h.Deferred;var t,n,i;return t=this._repo,n=this._path,i=e.wrapCallback(()=>{}),t.server_.onDisconnectCancel(n.toString(),(e,r)=>{'ok'===e&&Bt(t.onDisconnect_,n),vs(0,i,e,r)}),e.promise}remove(){Vr('OnDisconnect.remove',this._path);const e=new h.Deferred;return ds(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){Vr('OnDisconnect.set',this._path),Mr('OnDisconnect.set',e,this._path,!1);const t=new h.Deferred;return ds(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){Vr('OnDisconnect.setWithPriority',this._path),Mr('OnDisconnect.setWithPriority',e,this._path,!1),Wr('OnDisconnect.setWithPriority',t);const n=new h.Deferred;return ps(this._repo,this._path,e,t,n.wrapCallback(()=>{})),n.promise}update(e){Vr('OnDisconnect.update',this._path),Lr('OnDisconnect.update',e,this._path);const t=new h.Deferred;return _s(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Bs{constructor(e,t,n,i){this._repo=e,this._path=t,this._queryParams=n,this._orderByCalled=i}get key(){return Re(this._path)?null:Pe(this._path)}get ref(){return new Ys(this._repo,this._path)}get _queryIdentifier(){const e=Ft(this._queryParams),t=W(e);return'{}'===t?'default':t}get _queryObject(){return Ft(this._queryParams)}isEqual(e){if(!((e=(0,h.getModularInstance)(e))instanceof Bs))return!1;const t=this._repo===e._repo,n=Ae(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return t&&n&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+Ee(this._path)}}function Vs(e,t){if(!0===e._orderByCalled)throw new Error(t+": You can't combine multiple orderBy calls.")}function Hs(e){let t=null,n=null;if(e.hasStart()&&(t=e.getIndexStartValue()),e.hasEnd()&&(n=e.getIndexEndValue()),e.getIndex()===Qe){const i="Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",r="Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";if(e.hasStart()){if(e.getIndexStartName()!==A)throw new Error(i);if('string'!=typeof t)throw new Error(r)}if(e.hasEnd()){if(e.getIndexEndName()!==M)throw new Error(i);if('string'!=typeof n)throw new Error(r)}}else if(e.getIndex()===at){if(null!=t&&!Ar(t)||null!=n&&!Ar(n))throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).")}else if((0,h.assert)(e.getIndex()instanceof vt||e.getIndex()===Ct,'unknown index type.'),null!=t&&'object'==typeof t||null!=n&&'object'==typeof n)throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.")}function zs(e){if(e.hasStart()&&e.hasEnd()&&e.hasLimit()&&!e.hasAnchoredLimit())throw new Error("Query: Can't combine startAt(), startAfter(), endAt(), endBefore(), and limit(). Use limitToFirst() or limitToLast() instead.")}class Ys extends Bs{constructor(e,t){super(e,t,new St,!1)}get parent(){const e=Ne(this._path);return null===e?null:new Ys(this._repo,e)}get root(){let e=this;for(;null!==e.parent;)e=e.parent;return e}}class Ks{constructor(e,t,n){this._node=e,this.ref=t,this._index=n}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const t=new we(e),n=$s(this.ref,e);return new Ks(this._node.getChild(t),n,at)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){if(this._node.isLeafNode())return!1;return!!this._node.forEachChild(this._index,(t,n)=>e(new Ks(n,$s(this.ref,t),at)))}hasChild(e){const t=new we(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return!this._node.isLeafNode()&&!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Qs(e,t){return(e=(0,h.getModularInstance)(e))._checkNotDeleted('ref'),void 0!==t?$s(e._root,t):e._root}function Gs(e,t){(e=(0,h.getModularInstance)(e))._checkNotDeleted('refFromURL');const n=As(t,e._repo.repoInfo_.nodeAdmin);Hr('refFromURL',n);const i=n.repoInfo;return e._repo.repoInfo_.isCustomHost()||i.host===e._repo.repoInfo_.host||x("refFromURL: Host name does not match the current database: (found "+i.host+' but expected '+e._repo.repoInfo_.host+')'),Qs(e,n.path.toString())}function $s(e,t){return null===Te((e=(0,h.getModularInstance)(e))._path)?Br('child','path',t,!1):Ur('child','path',t,!1),new Ys(e._repo,xe(e._path,t))}function Xs(e){return e=(0,h.getModularInstance)(e),new Us(e._repo,e._path)}function Js(e,t){e=(0,h.getModularInstance)(e),Vr('push',e._path),Mr('push',t,e._path,!0);const n=ts(e._repo),i=Fs(n),r=$s(e,i),s=$s(e,i);let o;return o=null!=t?eo(s,t).then(()=>s):Promise.resolve(s),r.then=o.then.bind(o),r.catch=o.then.bind(o,void 0),r}function Zs(e){return Vr('remove',e._path),eo(e,null)}function eo(e,t){e=(0,h.getModularInstance)(e),Vr('set',e._path),Mr('set',t,e._path,!1);const n=new h.Deferred;return hs(e._repo,e._path,t,null,n.wrapCallback(()=>{})),n.promise}function to(e,t){e=(0,h.getModularInstance)(e),Vr('setPriority',e._path),Wr('setPriority',t);const n=new h.Deferred;return hs(e._repo,xe(e._path,'.priority'),t,null,n.wrapCallback(()=>{})),n.promise}function no(e,t,n){if(Vr('setWithPriority',e._path),Mr('setWithPriority',t,e._path,!1),Wr('setWithPriority',n),'.length'===e.key||'.keys'===e.key)throw'setWithPriority failed: '+e.key+' is a read-only object.';const i=new h.Deferred;return hs(e._repo,e._path,t,n,i.wrapCallback(()=>{})),i.promise}function io(e,t){Lr('update',t,e._path);const n=new h.Deferred;return cs(e._repo,e._path,t,n.wrapCallback(()=>{})),n.promise}function ro(e){e=(0,h.getModularInstance)(e);const t=new js(()=>{}),n=new so(t);return ls(e._repo,e,n).then(t=>new Ks(t,new Ys(e._repo,e._path),e._queryParams.getIndex()))}class so{constructor(e){this.callbackContext=e}respondsTo(e){return'value'===e}createEvent(e,t){const n=t._queryParams.getIndex();return new Ls('value',this,new Ks(e.snapshotNode,new Ys(t._repo,t._path),n))}getEventRunner(e){return'cancel'===e.getEventType()?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new Ws(this,e,t):null}matches(e){return e instanceof so&&(!e.callbackContext||!this.callbackContext||e.callbackContext.matches(this.callbackContext))}hasAnyCallback(){return null!==this.callbackContext}}class oo{constructor(e,t){this.eventType=e,this.callbackContext=t}respondsTo(e){let t='children_added'===e?'child_added':e;return t='children_removed'===t?'child_removed':t,this.eventType===t}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new Ws(this,e,t):null}createEvent(e,t){(0,h.assert)(null!=e.childName,'Child events should have a childName.');const n=$s(new Ys(t._repo,t._path),e.childName),i=t._queryParams.getIndex();return new Ls(e.type,this,new Ks(e.snapshotNode,n,i),e.prevName)}getEventRunner(e){return'cancel'===e.getEventType()?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof oo&&(this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)))}hasAnyCallback(){return!!this.callbackContext}}function ao(e,t,n,i,r){let s;if('object'==typeof i&&(s=void 0,r=i),'function'==typeof i&&(s=i),r&&r.onlyOnce){const t=n,i=(n,i)=>{ms(e._repo,e,a),t(n,i)};i.userCallback=n.userCallback,i.context=n.context,n=i}const o=new js(n,s||void 0),a='value'===t?new so(o):new oo(t,o);return fs(e._repo,e,a),()=>ms(e._repo,e,a)}function lo(e,t,n,i){return ao(e,'value',t,n,i)}function ho(e,t,n,i){return ao(e,'child_added',t,n,i)}function co(e,t,n,i){return ao(e,'child_changed',t,n,i)}function uo(e,t,n,i){return ao(e,'child_moved',t,n,i)}function po(e,t,n,i){return ao(e,'child_removed',t,n,i)}function _o(e,t,n){let i=null;const r=n?new js(n):null;'value'===t?i=new so(r):t&&(i=new oo(t,r)),ms(e._repo,e,i)}class fo{}class mo extends fo{constructor(e,t){super(),this._value=e,this._key=t,this.type='endAt'}_apply(e){Mr('endAt',this._value,e._path,!0);const t=Ot(e._queryParams,this._value,this._key);if(zs(t),Hs(t),e._queryParams.hasEnd())throw new Error("endAt: Starting point was already set (by another call to endAt, endBefore or equalTo).");return new Bs(e._repo,e._path,t,e._orderByCalled)}}function go(e,t){return jr('endAt','key',t),new mo(e,t)}class yo extends fo{constructor(e,t){super(),this._value=e,this._key=t,this.type='endBefore'}_apply(e){Mr('endBefore',this._value,e._path,!1);const t=At(e._queryParams,this._value,this._key);if(zs(t),Hs(t),e._queryParams.hasEnd())throw new Error("endBefore: Starting point was already set (by another call to endAt, endBefore or equalTo).");return new Bs(e._repo,e._path,t,e._orderByCalled)}}function vo(e,t){return jr('endBefore','key',t),new yo(e,t)}class Co extends fo{constructor(e,t){super(),this._value=e,this._key=t,this.type='startAt'}_apply(e){Mr('startAt',this._value,e._path,!0);const t=Rt(e._queryParams,this._value,this._key);if(zs(t),Hs(t),e._queryParams.hasStart())throw new Error("startAt: Starting point was already set (by another call to startAt, startBefore or equalTo).");return new Bs(e._repo,e._path,t,e._orderByCalled)}}function wo(e=null,t){return jr('startAt','key',t),new Co(e,t)}class bo extends fo{constructor(e,t){super(),this._value=e,this._key=t,this.type='startAfter'}_apply(e){Mr('startAfter',this._value,e._path,!1);const t=Dt(e._queryParams,this._value,this._key);if(zs(t),Hs(t),e._queryParams.hasStart())throw new Error("startAfter: Starting point was already set (by another call to startAt, startAfter, or equalTo).");return new Bs(e._repo,e._path,t,e._orderByCalled)}}function To(e,t){return jr('startAfter','key',t),new bo(e,t)}class Io extends fo{constructor(e){super(),this._limit=e,this.type='limitToFirst'}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToFirst: Limit was already set (by another call to limitToFirst or limitToLast).");return new Bs(e._repo,e._path,Nt(e._queryParams,this._limit),e._orderByCalled)}}function ko(e){if('number'!=typeof e||Math.floor(e)!==e||e<=0)throw new Error('limitToFirst: First argument must be a positive integer.');return new Io(e)}class Po extends fo{constructor(e){super(),this._limit=e,this.type='limitToLast'}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");return new Bs(e._repo,e._path,xt(e._queryParams,this._limit),e._orderByCalled)}}function Eo(e){if('number'!=typeof e||Math.floor(e)!==e||e<=0)throw new Error('limitToLast: First argument must be a positive integer.');return new Po(e)}class So extends fo{constructor(e){super(),this._path=e,this.type='orderByChild'}_apply(e){Vs(e,'orderByChild');const t=new we(this._path);if(Re(t))throw new Error('orderByChild: cannot pass in empty path. Use orderByValue() instead.');const n=new vt(t),i=Mt(e._queryParams,n);return Hs(i),new Bs(e._repo,e._path,i,!0)}}function No(e){if('$key'===e)throw new Error('orderByChild: "$key" is invalid.  Use orderByKey() instead.');if('$priority'===e)throw new Error('orderByChild: "$priority" is invalid.  Use orderByPriority() instead.');if('$value'===e)throw new Error('orderByChild: "$value" is invalid.  Use orderByValue() instead.');return Ur('orderByChild','path',e,!1),new So(e)}class xo extends fo{constructor(){super(...arguments),this.type='orderByKey'}_apply(e){Vs(e,'orderByKey');const t=Mt(e._queryParams,Qe);return Hs(t),new Bs(e._repo,e._path,t,!0)}}function Ro(){return new xo}class Do extends fo{constructor(){super(...arguments),this.type='orderByPriority'}_apply(e){Vs(e,'orderByPriority');const t=Mt(e._queryParams,at);return Hs(t),new Bs(e._repo,e._path,t,!0)}}function Oo(){return new Do}class Ao extends fo{constructor(){super(...arguments),this.type='orderByValue'}_apply(e){Vs(e,'orderByValue');const t=Mt(e._queryParams,Ct);return Hs(t),new Bs(e._repo,e._path,t,!0)}}function Mo(){return new Ao}class qo extends fo{constructor(e,t){super(),this._value=e,this._key=t,this.type='equalTo'}_apply(e){if(Mr('equalTo',this._value,e._path,!1),e._queryParams.hasStart())throw new Error("equalTo: Starting point was already set (by another call to startAt/startAfter or equalTo).");if(e._queryParams.hasEnd())throw new Error("equalTo: Ending point was already set (by another call to endAt/endBefore or equalTo).");return new mo(this._value,this._key)._apply(new Co(this._value,this._key)._apply(e))}}function Fo(e,t){return jr('equalTo','key',t),new qo(e,t)}function Lo(e,...t){let n=(0,h.getModularInstance)(e);for(const e of t)n=e._apply(n);return n}!(function(e){(0,h.assert)(!Ci,'__referenceConstructor has already been defined'),Ci=e})(Ys),(function(e){(0,h.assert)(!wi,'__referenceConstructor has already been defined'),wi=e})(Ys);
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Wo='FIREBASE_DATABASE_EMULATOR_HOST',jo={};let Uo=!1;function Bo(e,t,n,i){const r=t.lastIndexOf(':'),s=t.substring(0,r),o=(0,h.isCloudWorkstation)(s);e.repoInfo_=new ne(t,o,e.repoInfo_.namespace,e.repoInfo_.webSocketOnly,e.repoInfo_.nodeAdmin,e.repoInfo_.persistenceKey,e.repoInfo_.includeNamespaceInQueryParams,!0,n),i&&(e.authTokenProvider_=i)}function Vo(e,t,n,i,r){let s=i||e.options.databaseURL;void 0===s&&(e.options.projectId||x("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),E('Using default host for project ',e.options.projectId),s=`${e.options.projectId}-default-rtdb.firebaseio.com`);let o,a,l=As(s,r),h=l.repoInfo;'undefined'!=typeof process&&process.env&&(a=process.env[Wo]),a?(o=!0,s=`http://${a}?ns=${h.namespace}`,l=As(s,r),h=l.repoInfo):o=!l.repoInfo.secure;const c=r&&o?new $($.OWNER):new G(e.name,e.options,t);Hr('Invalid Firebase Database URL',l),Re(l.path)||x("Database URL must point to the root of a Firebase Database (not including a child path).");const u=zo(h,e,c,new Q(e,n));return new Ko(u,e)}function Ho(e,t){const n=jo[t];n&&n[e.key]===e||x(`Database ${t}(${e.repoInfo_}) has already been deleted.`),gs(e),delete n[e.key]}function zo(e,t,n,i){let r=jo[t.name];r||(r={},jo[t.name]=r);let s=r[e.toURLString()];return s&&x('Database initialized multiple times. Please make sure the format of the database URL matches with each database() call.'),s=new Zr(e,Uo,n,i),r[e.toURLString()]=s,s}function Yo(e){Uo=e}class Ko{constructor(e,t){this._repoInternal=e,this.app=t,this.type='database',this._instanceStarted=!1}get _repo(){return this._instanceStarted||(es(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Ys(this._repo,be())),this._rootInternal}_delete(){return null!==this._rootInternal&&(Ho(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){null===this._rootInternal&&x('Cannot call '+e+' on a deleted database.')}}function Qo(){me.IS_TRANSPORT_INITIALIZED&&R('Transport has already been initialized. Please call this function before calling ref or setting up a listener')}function Go(){Qo(),de.forceDisallow()}function $o(){Qo(),fe.forceDisallow(),de.forceAllow()}function Xo(e=(0,a.getApp)(),t){const n=(0,a._getProvider)(e,'database').getImmediate({identifier:t});if(!n._instanceStarted){const e=(0,h.getDefaultEmulatorHostnameAndPort)('database');e&&Jo(n,...e)}return n}function Jo(e,t,n,i={}){(e=(0,h.getModularInstance)(e))._checkNotDeleted('useEmulator');const r=`${t}:${n}`,s=e._repoInternal;if(e._instanceStarted){if(r===e._repoInternal.repoInfo_.host&&(0,h.deepEqual)(i,s.repoInfo_.emulatorOptions))return;x('connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.')}let o;if(s.repoInfo_.nodeAdmin)i.mockUserToken&&x('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new $($.OWNER);else if(i.mockUserToken){const t='string'==typeof i.mockUserToken?i.mockUserToken:(0,h.createMockUserToken)(i.mockUserToken,e.app.options.projectId);o=new $(t)}(0,h.isCloudWorkstation)(t)&&(0,h.pingServer)(t),Bo(s,r,i,o)}function Zo(e){(e=(0,h.getModularInstance)(e))._checkNotDeleted('goOffline'),gs(e._repo)}function ea(e){var t;(e=(0,h.getModularInstance)(e))._checkNotDeleted('goOnline'),(t=e._repo).persistentConnection_&&t.persistentConnection_.resume(Xr)}function ta(e,t){P(e,t)}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const na={'.sv':'timestamp'};function ia(){return na}function ra(e){return{'.sv':{increment:e}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class sa{constructor(e,t){this.committed=e,this.snapshot=t}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function oa(e,t,n){if(e=(0,h.getModularInstance)(e),Vr('Reference.transaction',e._path),'.length'===e.key||'.keys'===e.key)throw'Reference.transaction failed: '+e.key+' is a read-only object.';const i=n?.applyLocally??!0,r=new h.Deferred,s=lo(e,()=>{});return Cs(e._repo,e._path,t,(t,n,i)=>{let s=null;t?r.reject(t):(s=new Ks(i,new Ys(e._repo,e._path),at),r.resolve(new sa(n,s)))},s,i),r.promise}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */Ve.prototype.simpleListen=function(e,t){this.sendRequest('q',{p:e},t)},Ve.prototype.echo=function(e,t){this.sendRequest('echo',{d:e},t)};const aa=function(e){const t=Ve.prototype.put;return Ve.prototype.put=function(n,i,r,s){void 0!==s&&(s=e()),t.call(this,n,i,r,s)},function(){Ve.prototype.put=t}},la=function(e){Yo(e)};
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function ha({app:e,url:t,version:n,customAuthImpl:i,customAppCheckImpl:r,nodeAdmin:s=!1}){_(n);const o=new l.ComponentContainer('database-standalone'),a=new l.Provider('auth-internal',o);let h;return r&&(h=new l.Provider('app-check-internal',o),h.setComponent(new l.Component('app-check-internal',()=>r,"PRIVATE"))),a.setComponent(new l.Component('auth-internal',()=>i,"PRIVATE")),Vo(e,a,h,t,s)}var ca;_(a.SDK_VERSION),(0,a._registerComponent)(new l.Component('database',(e,{instanceIdentifier:t})=>Vo(e.getProvider('app').getImmediate(),e.getProvider('auth-internal'),e.getProvider('app-check-internal'),t),"PUBLIC").setMultipleInstances(!0)),(0,a.registerVersion)(u,d,ca),(0,a.registerVersion)(u,d,'esm2020')},1391,[1384,1385,1386,1388]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"persistence",{enumerable:!0,get:function(){return t}});const t=r(d[0]).browserLocalPersistence},1392,[1381]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"QueryClientContext",{enumerable:!0,get:function(){return n}}),Object.defineProperty(_e,"QueryClientProvider",{enumerable:!0,get:function(){return o}}),Object.defineProperty(_e,"useQueryClient",{enumerable:!0,get:function(){return u}});var e=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[0])),t=r(_d[1]);const n=e.createContext(void 0),u=t=>{const u=e.useContext(n);if(t)return t;if(!u)throw new Error("No QueryClient set, use QueryClientProvider to set one");return u},o=({client:u,children:o})=>(e.useEffect(()=>(u.mount(),()=>{u.unmount()}),[u]),(0,t.jsx)(n.Provider,{value:u,children:o}))},1393,[12,6]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"HydrationBoundary",{enumerable:!0,get:function(){return u}});var e=r(_d[0]),t=r(_d[1]),n=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[2]));const u=({children:u,options:s={},state:c,queryClient:o})=>{const d=(0,e.useQueryClient)(o),f=n.useRef(s);n.useEffect(()=>{f.current=s});const y=n.useMemo(()=>{if(c){if("object"!=typeof c)return;const e=d.getQueryCache(),n=c.queries||[],u=[],s=[];for(const t of n){const n=e.get(t.queryHash);n?(t.state.dataUpdatedAt>n.state.dataUpdatedAt||t.promise&&"pending"!==n.state.status&&"fetching"!==n.state.fetchStatus&&t.dehydratedAt>n.state.dataUpdatedAt)&&s.push(t):u.push(t)}if(u.length>0&&(0,t.hydrate)(d,{queries:u},f.current),s.length>0)return s}},[d,c]);return n.useEffect(()=>{y&&(0,t.hydrate)(d,{queries:y},f.current)},[d,y]),u}},1394,[1393,1395,12]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"CancelledError",{enumerable:!0,get:function(){return l.CancelledError}}),Object.defineProperty(e,"InfiniteQueryObserver",{enumerable:!0,get:function(){return O.InfiniteQueryObserver}}),Object.defineProperty(e,"Mutation",{enumerable:!0,get:function(){return P.Mutation}}),Object.defineProperty(e,"MutationCache",{enumerable:!0,get:function(){return j.MutationCache}}),Object.defineProperty(e,"MutationObserver",{enumerable:!0,get:function(){return h.MutationObserver}}),Object.defineProperty(e,"QueriesObserver",{enumerable:!0,get:function(){return s.QueriesObserver}}),Object.defineProperty(e,"Query",{enumerable:!0,get:function(){return y.Query}}),Object.defineProperty(e,"QueryCache",{enumerable:!0,get:function(){return M.QueryCache}}),Object.defineProperty(e,"QueryClient",{enumerable:!0,get:function(){return Q.QueryClient}}),Object.defineProperty(e,"QueryObserver",{enumerable:!0,get:function(){return p.QueryObserver}}),Object.defineProperty(e,"dataTagErrorSymbol",{enumerable:!0,get:function(){return S.dataTagErrorSymbol}}),Object.defineProperty(e,"dataTagSymbol",{enumerable:!0,get:function(){return S.dataTagSymbol}}),Object.defineProperty(e,"defaultScheduler",{enumerable:!0,get:function(){return f.defaultScheduler}}),Object.defineProperty(e,"defaultShouldDehydrateMutation",{enumerable:!0,get:function(){return c.defaultShouldDehydrateMutation}}),Object.defineProperty(e,"defaultShouldDehydrateQuery",{enumerable:!0,get:function(){return c.defaultShouldDehydrateQuery}}),Object.defineProperty(e,"dehydrate",{enumerable:!0,get:function(){return c.dehydrate}}),Object.defineProperty(e,"dehydrateQuery",{enumerable:!0,get:function(){return c.dehydrateQuery}}),Object.defineProperty(e,"environmentManager",{enumerable:!0,get:function(){return u.environmentManager}}),Object.defineProperty(e,"experimental_streamedQuery",{enumerable:!0,get:function(){return v.streamedQuery}}),Object.defineProperty(e,"focusManager",{enumerable:!0,get:function(){return o.focusManager}}),Object.defineProperty(e,"hashKey",{enumerable:!0,get:function(){return n.hashKey}}),Object.defineProperty(e,"hydrate",{enumerable:!0,get:function(){return c.hydrate}}),Object.defineProperty(e,"isCancelledError",{enumerable:!0,get:function(){return l.isCancelledError}}),Object.defineProperty(e,"isServer",{enumerable:!0,get:function(){return n.isServer}}),Object.defineProperty(e,"keepPreviousData",{enumerable:!0,get:function(){return n.keepPreviousData}}),Object.defineProperty(e,"matchMutation",{enumerable:!0,get:function(){return n.matchMutation}}),Object.defineProperty(e,"matchQuery",{enumerable:!0,get:function(){return n.matchQuery}}),Object.defineProperty(e,"noop",{enumerable:!0,get:function(){return n.noop}}),Object.defineProperty(e,"notifyManager",{enumerable:!0,get:function(){return f.notifyManager}}),Object.defineProperty(e,"onlineManager",{enumerable:!0,get:function(){return b.onlineManager}}),Object.defineProperty(e,"partialMatchKey",{enumerable:!0,get:function(){return n.partialMatchKey}}),Object.defineProperty(e,"replaceEqualDeep",{enumerable:!0,get:function(){return n.replaceEqualDeep}}),Object.defineProperty(e,"shouldThrowError",{enumerable:!0,get:function(){return n.shouldThrowError}}),Object.defineProperty(e,"skipToken",{enumerable:!0,get:function(){return n.skipToken}}),Object.defineProperty(e,"timeoutManager",{enumerable:!0,get:function(){return t.timeoutManager}}),Object.defineProperty(e,"unsetMarker",{enumerable:!0,get:function(){return S.unsetMarker}});var t=r(d[0]),n=r(d[1]),u=r(d[2]),o=r(d[3]),c=r(d[4]),f=r(d[5]),b=r(d[6]),l=r(d[7]),y=r(d[8]),p=r(d[9]),O=r(d[10]),P=r(d[11]),j=r(d[12]),h=r(d[13]),s=r(d[14]),M=r(d[15]),Q=r(d[16]),v=r(d[17]),S=r(d[18])},1395,[1396,1397,1398,1399,1401,1402,1403,1404,1405,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"TimeoutManager",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"defaultTimeoutProvider",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"systemSetTimeoutZero",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"timeoutManager",{enumerable:!0,get:function(){return o}});const t={setTimeout:(t,n)=>setTimeout(t,n),clearTimeout:t=>clearTimeout(t),setInterval:(t,n)=>setInterval(t,n),clearInterval:t=>clearInterval(t)};var n=class{#e=t;#t=!1;setTimeoutProvider(t){this.#e=t}setTimeout(t,n){return this.#e.setTimeout(t,n)}clearTimeout(t){this.#e.clearTimeout(t)}setInterval(t,n){return this.#e.setInterval(t,n)}clearInterval(t){this.#e.clearInterval(t)}};const o=new n;function u(t){setTimeout(t,0)}},1396,[]);
__d(function(g,r,_i,_a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"addConsumeAwareSignal",{enumerable:!0,get:function(){return M}}),Object.defineProperty(e,"addToEnd",{enumerable:!0,get:function(){return w}}),Object.defineProperty(e,"addToStart",{enumerable:!0,get:function(){return A}}),Object.defineProperty(e,"ensureQueryFn",{enumerable:!0,get:function(){return F}}),Object.defineProperty(e,"fetchSignal",{enumerable:!0,get:function(){return E}}),Object.defineProperty(e,"functionalUpdate",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"hashKey",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"hashQueryKeyByOptions",{enumerable:!0,get:function(){return y}}),Object.defineProperty(e,"isPlainArray",{enumerable:!0,get:function(){return P}}),Object.defineProperty(e,"isPlainObject",{enumerable:!0,get:function(){return h}}),Object.defineProperty(e,"isServer",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"isValidTimeout",{enumerable:!0,get:function(){return i}}),Object.defineProperty(e,"keepPreviousData",{enumerable:!0,get:function(){return v}}),Object.defineProperty(e,"matchMutation",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"matchQuery",{enumerable:!0,get:function(){return a}}),Object.defineProperty(e,"noop",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"partialMatchKey",{enumerable:!0,get:function(){return b}}),Object.defineProperty(e,"replaceData",{enumerable:!0,get:function(){return k}}),Object.defineProperty(e,"replaceEqualDeep",{enumerable:!0,get:function(){return j}}),Object.defineProperty(e,"resolveQueryValue",{enumerable:!0,get:function(){return f}}),Object.defineProperty(e,"shallowEqualObjects",{enumerable:!0,get:function(){return O}}),Object.defineProperty(e,"shouldThrowError",{enumerable:!0,get:function(){return T}}),Object.defineProperty(e,"skipToken",{enumerable:!0,get:function(){return K}}),Object.defineProperty(e,"sleep",{enumerable:!0,get:function(){return q}}),Object.defineProperty(e,"timeUntilStale",{enumerable:!0,get:function(){return c}});var t=r(d[0]);const n="undefined"==typeof window||"Deno"in globalThis;function u(){}function o(t,n){return"function"==typeof t?t(n):t}function i(t){return"number"==typeof t&&t>=0&&t!==1/0}function c(t,n){return Math.max(t+(n||0)-Date.now(),0)}function f(t,n){return"function"==typeof t?t(n):t}function a(t,n){const{type:u="all",exact:o,fetchStatus:i,predicate:c,queryKey:f,stale:a}=t;if(f)if(o){if(n.queryHash!==y(f,n.options))return!1}else if(!b(n.queryKey,f))return!1;if("all"!==u){const t=n.isActive();if("active"===u&&!t)return!1;if("inactive"===u&&t)return!1}return("boolean"!=typeof a||n.isStale()===a)&&((!i||i===n.state.fetchStatus)&&!(c&&!c(n)))}function l(t,n){const{exact:u,status:o,predicate:i,mutationKey:c}=t;if(c){if(!n.options.mutationKey)return!1;if(u){if(s(n.options.mutationKey)!==s(c))return!1}else if(!b(n.options.mutationKey,c))return!1}return(!o||n.state.status===o)&&!(i&&!i(n))}function y(t,n){return(n?.queryKeyHashFn||s)(t)}function s(t){return JSON.stringify(t,(t,n)=>h(n)?Object.keys(n).sort().reduce((t,u)=>(t[u]=n[u],t),{}):n)}function b(t,n){if(t===n)return!0;if(typeof t!=typeof n)return!1;if(t&&n&&"object"==typeof t&&"object"==typeof n){if(Array.isArray(t)&&Array.isArray(n)){if(n.length>t.length)return!1;for(let u=0;u<n.length;u++)if(!b(t[u],n[u]))return!1;return!0}const u=Object.keys(n);for(const o of u)if(!b(t[o],n[o]))return!1;return!0}return!1}const p=Object.prototype.hasOwnProperty;function j(t,n,u=0){if(t===n)return t;if(u>500)return n;const o=P(t)&&P(n);if(!(o||h(t)&&h(n)))return n;const i=(o?t:Object.keys(t)).length,c=o?n:Object.keys(n),f=c.length,a=o?new Array(f):{};let l=0;for(let y=0;y<f;y++){const f=o?y:c[y],s=t[f],b=n[f];if(s===b){a[f]=s,(o?y<i:p.call(t,f))&&l++;continue}if(null===s||null===b||"object"!=typeof s||"object"!=typeof b){a[f]=b;continue}const O=j(s,b,u+1);a[f]=O,O===s&&l++}return i===f&&l===i?t:a}function O(t,n){if(!n||Object.keys(t).length!==Object.keys(n).length)return!1;for(const u of Object.keys(t))if(!p.call(n,u)||t[u]!==n[u])return!1;return!0}function P(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function h(t){if(!S(t))return!1;const n=Object.getPrototypeOf(t),u=n?.constructor;if(void 0===u)return!0;if("function"!=typeof u)return!1;const o=u.prototype;return!!S(o)&&(!!o.hasOwnProperty("isPrototypeOf")&&n===Object.prototype)}function S(t){return"[object Object]"===Object.prototype.toString.call(t)}function q(n){return new Promise(u=>{t.timeoutManager.setTimeout(u,n)})}function k(t,n,u){return"function"==typeof u.structuralSharing?u.structuralSharing(t,n):!1!==u.structuralSharing?j(t,n):n}function v(t){return t}function w(t,n,u=0){const o=[...t,n];return u&&o.length>u?o.slice(-u):o}function A(t,n,u=0){const o=[n,...t];return u&&o.length>u?o.slice(0,u):o}const K=Symbol();function F(t,n){return!t.queryFn&&n?.initialPromise?()=>n.initialPromise:t.queryFn&&t.queryFn!==K?t.queryFn:()=>Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`))}function T(t,n){return"function"==typeof t?t(...n):!!t}const E=Symbol();function M(t,n,u,o){let i,c=!1;return Object.defineProperties(t,{[E]:{value:o},signal:{enumerable:!0,get:()=>(i??=n(),c||(c=!0,i.aborted?u():i.addEventListener("abort",u,{once:!0})),i)}}),t}},1397,[1396]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"environmentManager",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"isServer",{enumerable:!0,get:function(){return u}});var t=r(d[0]);let n=()=>t.isServer;const u=()=>n(),o={isServer:u,setIsServer(t){n=t}}},1398,[1397]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"FocusManager",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"focusManager",{enumerable:!0,get:function(){return n}});var s=r(d[0]),t=class extends s.Subscribable{#e;#s;#t;constructor(){super(),this.#t=s=>{if("undefined"!=typeof window&&window.addEventListener){const t=()=>s();return window.addEventListener("visibilitychange",t,!1),()=>{window.removeEventListener("visibilitychange",t)}}}}onSubscribe(){this.#s||this.setEventListener(this.#t)}onUnsubscribe(){this.hasListeners()||(this.#s?.(),this.#s=void 0)}setEventListener(s){this.#t=s,this.#s?.(),this.#s=s(s=>{"boolean"==typeof s?this.setFocused(s):this.onFocus()})}setFocused(s){this.#e!==s&&(this.#e=s,this.onFocus())}onFocus(){const s=this.isFocused();this.listeners.forEach(t=>{t(s)})}isFocused(){return"boolean"==typeof this.#e?this.#e:"hidden"!==globalThis.document?.visibilityState}};const n=new t},1399,[1400]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"Subscribable",{enumerable:!0,get:function(){return s}});var s=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(s){return this.listeners.add(s),this.onSubscribe(),()=>{this.listeners.delete(s),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}}},1400,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"defaultShouldDehydrateMutation",{enumerable:!0,get:function(){return c}}),Object.defineProperty(e,"defaultShouldDehydrateQuery",{enumerable:!0,get:function(){return y}}),Object.defineProperty(e,"dehydrate",{enumerable:!0,get:function(){return h}}),Object.defineProperty(e,"dehydrateQuery",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"hydrate",{enumerable:!0,get:function(){return p}});var t=r(d[0]);function s(s){let u;if(s.then(t=>(u=t,t),t.noop)?.catch?.(t.noop),void 0!==u)return{data:u}}function u(t){return{mutationKey:t.options.mutationKey,state:t.state,...t.options.scope&&{scope:t.options.scope},...t.meta&&{meta:t.meta}}}function n(s,u,n){const o=s.promise?.then(u).catch(t=>!1===n?.(t)?Promise.reject(t):Promise.reject(new Error("redacted")));return o?.catch(t.noop),o}function o(t,s,u){return{dehydratedAt:Date.now(),state:{...t.state,...void 0!==t.state.data&&{data:s?s(t.state.data):t.state.data}},queryKey:t.queryKey,queryHash:t.queryHash,..."pending"===t.state.status&&{promise:n(t,s,u)},...t.meta&&{meta:t.meta},...t.queryType&&{queryType:t.queryType}}}function c(t){return t.state.isPaused}function y(t){return"success"===t.state.status}function h(t,s={}){const n=s.shouldDehydrateMutation??t.getDefaultOptions().dehydrate?.shouldDehydrateMutation??c,h=t.getMutationCache().getAll().flatMap(t=>n(t)?[u(t)]:[]),p=s.shouldDehydrateQuery??t.getDefaultOptions().dehydrate?.shouldDehydrateQuery??y,l=s.shouldRedactErrors??t.getDefaultOptions().dehydrate?.shouldRedactErrors,f=s.serializeData??t.getDefaultOptions().dehydrate?.serializeData;return{mutations:h,queries:t.getQueryCache().getAll().flatMap(t=>p(t)?[o(t,f,l)]:[])}}function p(u,n,o){const c=u.getMutationCache(),y=u.getQueryCache(),h=o?.defaultOptions?.deserializeData??u.getDefaultOptions().hydrate?.deserializeData;n.mutations?.forEach(({state:t,...s})=>{c.build(u,{...u.getDefaultOptions().hydrate?.mutations,...o?.defaultOptions?.mutations,...s},t)}),n.queries?.forEach(({queryKey:n,state:c,queryHash:p,meta:l,promise:f,dehydratedAt:D,queryType:q})=>{const O=f?s(f):void 0,b=void 0===c.data?O?.data:c.data,v=void 0===b?b:h?h(b):b;let P=y.get(p);const A="pending"===P?.state.status,j="fetching"===P?.state.fetchStatus;if(P){const t=O&&D>P.state.dataUpdatedAt;if(c.dataUpdatedAt>P.state.dataUpdatedAt||t){const{fetchStatus:t,...s}=c;P.setState({...s,data:v,..."pending"===c.status&&void 0!==v&&{status:"success",dataUpdatedAt:D,...!j&&{fetchStatus:"idle"}}})}}else P=y.build(u,{...u.getDefaultOptions().hydrate?.queries,...o?.defaultOptions?.queries,queryKey:n,queryHash:p,meta:l,_type:q},{...c,data:v,fetchStatus:"idle",status:"pending"===c.status&&void 0!==v?"success":c.status,..."pending"===c.status&&void 0!==v&&{dataUpdatedAt:D}});f&&!O&&!A&&!j&&D>P.state.dataUpdatedAt&&P.fetch(void 0,{initialPromise:Promise.resolve(f).then(h)}).catch(t.noop)})}},1401,[1397]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"createNotifyManager",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"defaultScheduler",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"notifyManager",{enumerable:!0,get:function(){return c}});const t=r(d[0]).systemSetTimeoutZero;function n(){let n=[],c=0,u=t=>{t()},o=t=>{t()},f=t;const l=t=>{c?n.push(t):f(()=>{u(t)})},s=()=>{const t=n;n=[],t.length&&f(()=>{o(()=>{t.forEach(t=>{u(t)})})})};return{batch:t=>{let n;c++;try{n=t()}finally{c--,c||s()}return n},batchCalls:t=>(...n)=>{l(()=>{t(...n)})},schedule:l,setNotifyFunction:t=>{u=t},setBatchNotifyFunction:t=>{o=t},setScheduler:t=>{f=t}}}const c=n()},1402,[1396]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"OnlineManager",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"onlineManager",{enumerable:!0,get:function(){return s}});var n=r(d[0]),t=class extends n.Subscribable{#e=!0;#n;#t;constructor(){super(),this.#t=n=>{if("undefined"!=typeof window&&window.addEventListener){const t=()=>n(!0),s=()=>n(!1);return window.addEventListener("online",t,!1),window.addEventListener("offline",s,!1),()=>{window.removeEventListener("online",t),window.removeEventListener("offline",s)}}}}onSubscribe(){this.#n||this.setEventListener(this.#t)}onUnsubscribe(){this.hasListeners()||(this.#n?.(),this.#n=void 0)}setEventListener(n){this.#t=n,this.#n?.(),this.#n=n(this.setOnline.bind(this))}setOnline(n){this.#e!==n&&(this.#e=n,this.listeners.forEach(t=>{t(n)}))}isOnline(){return this.#e}};const s=new t},1403,[1400]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"CancelledError",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"canFetch",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"createRetryer",{enumerable:!0,get:function(){return y}}),Object.defineProperty(e,"isCancelledError",{enumerable:!0,get:function(){return f}});var n=r(d[0]),t=r(d[1]),o=r(d[2]),c=r(d[3]);function u(n){return Math.min(1e3*2**n,3e4)}function s(n){return"online"!==(n??"online")||c.onlineManager.isOnline()}var l=class extends Error{constructor(n){super("CancelledError"),this.revert=n?.revert,this.silent=n?.silent}};function f(n){return n instanceof l}function y(f){let y,p,h,v=!1,P=0,b="pending";const j=new Promise((n,t)=>{p=n,h=t});j.catch(n.noop);const M=()=>"pending"!==b,O=()=>o.focusManager.isFocused()&&("always"===f.networkMode||c.onlineManager.isOnline())&&f.canRun(),w=()=>s(f.networkMode)&&f.canRun(),C=n=>{M()||(y?.(),b="resolved",p(n))},R=n=>{M()||(y?.(),b="rejected",h(n))},E=n=>new Promise(t=>{y=o=>{(M()||n())&&t(o)},f.onPause?.()}).then(()=>{y=void 0,M()||f.onContinue?.()}),_=()=>{if(M())return;let o;const c=0===P?f.initialPromise:void 0;try{o=c??f.fn()}catch(n){o=Promise.reject(n)}Promise.resolve(o).then(C).catch(o=>{if(M())return;const c=f.retry??((0,t.isServer)()?0:3),s=f.retryDelay??u,l="function"==typeof s?s(P,o):s,y=!0===c||"number"==typeof c&&P<c||"function"==typeof c&&c(P,o);!v&&y?(P++,f.onFail?.(P,o),(0,n.sleep)(l).then(()=>M()||O()?void 0:E(O)).then(()=>{v?R(o):_()})):R(o)})};return{promise:j,status:()=>b,cancel:n=>{if(!M()){const t=new l(n);R(t),f.onCancel?.(t)}},continue:()=>(y?.(),j),cancelRetry:()=>{v=!0},continueRetry:()=>{v=!1},canStart:w,start:()=>(w()?_():E(w).then(_),j)}}},1404,[1397,1398,1399,1403]);
__d(function(g,r,i,a,m,_e,d){"use strict";var t,e,s,n,o,u,h,l,c,f;function p(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"Query",{enumerable:!0,get:function(){return w}}),Object.defineProperty(_e,"fetchState",{enumerable:!0,get:function(){return P}});var v=p(r(d[0])),y=p(r(d[1])),b=r(d[2]),O=r(d[3]),S=r(d[4]),C=r(d[5]),F=r(d[6]),w=(t=(0,y.default)("queryType"),e=(0,y.default)("initialState"),s=(0,y.default)("revertState"),n=(0,y.default)("cache"),o=(0,y.default)("client"),u=(0,y.default)("retryer"),h=(0,y.default)("fetchPromise"),l=(0,y.default)("defaultOptions"),c=(0,y.default)("abortSignalConsumed"),f=(0,y.default)("dispatch"),class extends C.Removable{constructor(p){super(),Object.defineProperty(this,f,{value:U}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,n,{writable:!0,value:void 0}),Object.defineProperty(this,o,{writable:!0,value:void 0}),Object.defineProperty(this,u,{writable:!0,value:void 0}),Object.defineProperty(this,h,{writable:!0,value:void 0}),Object.defineProperty(this,l,{writable:!0,value:void 0}),Object.defineProperty(this,c,{writable:!0,value:void 0}),(0,v.default)(this,c)[c]=!1,(0,v.default)(this,l)[l]=p.defaultOptions,this.setOptions(p.options),this.observers=[],(0,v.default)(this,o)[o]=p.client,(0,v.default)(this,n)[n]=(0,v.default)(this,o)[o].getQueryCache(),this.queryKey=p.queryKey,this.queryHash=p.queryHash,(0,v.default)(this,e)[e]=R(this.options),this.state=p.state??(0,v.default)(this,e)[e],this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return(0,v.default)(this,t)[t]}get promise(){return(0,v.default)(this,u)[u]?.promise}setOptions(s){if(this.options={...(0,v.default)(this,l)[l],...s},s?._type&&((0,v.default)(this,t)[t]=s._type),this.updateGcTime(this.options.gcTime),this.state&&void 0===this.state.data){const t=R(this.options);void 0!==t.data&&(this.setState(q(t.data,t.dataUpdatedAt)),(0,v.default)(this,e)[e]=t)}}optionalRemove(){this.observers.length||"idle"!==this.state.fetchStatus||(0,v.default)(this,n)[n].remove(this)}setData(t,e){const s=(0,b.replaceData)(this.state.data,t,this.options);return(0,v.default)(this,f)[f]({data:s,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),s}setState(t){(0,v.default)(this,f)[f]({type:"setState",state:t})}cancel(t){const e=(0,v.default)(this,u)[u]?.promise;return(0,v.default)(this,u)[u]?.cancel(t),e?e.then(b.noop).catch(b.noop):Promise.resolve()}destroy(){super.destroy(),this.cancel({silent:!0})}get resetState(){return(0,v.default)(this,e)[e]}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(t=>!1!==(0,b.resolveQueryValue)(t.options.enabled,this))}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===b.skipToken||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return void 0!==this.state.data&&(this.getObserversCount()>0&&this.observers.some(t=>"static"===(0,b.resolveQueryValue)(t.options.staleTime,this)))}isStale(){return this.getObserversCount()>0?this.observers.some(t=>t.getCurrentResult().isStale):void 0===this.state.data||this.state.isInvalidated}isStaleByTime(t=0){return void 0===this.state.data||"static"!==t&&(!!this.state.isInvalidated||!(0,b.timeUntilStale)(this.state.dataUpdatedAt,t))}onFocus(){this.observers.find(t=>t.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),(0,v.default)(this,u)[u]?.continue()}onOnline(){this.observers.find(t=>t.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),(0,v.default)(this,u)[u]?.continue()}addObserver(t){this.observers.includes(t)||(this.observers.push(t),this.clearGcTimeout(),(0,v.default)(this,n)[n].notify({type:"observerAdded",query:this,observer:t}))}removeObserver(t){const e=this.observers.indexOf(t);-1!==e&&(this.observers.splice(e,1),this.observers.length||((0,v.default)(this,u)[u]&&((0,v.default)(this,c)[c]||"paused"===this.state.fetchStatus&&"pending"===this.state.status?(0,v.default)(this,u)[u].cancel({revert:!0}):(0,v.default)(this,u)[u].cancelRetry()),this.scheduleGc()),(0,v.default)(this,n)[n].notify({type:"observerRemoved",query:this,observer:t}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||(0,v.default)(this,f)[f]({type:"invalidate"})}async fetch(e,l){if("idle"!==this.state.fetchStatus&&"rejected"!==(0,v.default)(this,u)[u]?.status())if(void 0!==this.state.data&&l?.cancelRefetch)this.cancel({silent:!0});else if((0,v.default)(this,u)[u]&&(0,v.default)(this,h)[h])return(0,v.default)(this,u)[u].continueRetry(),(0,v.default)(this,h)[h];if(e&&this.setOptions(e),!this.options.queryFn){const t=this.observers.find(t=>t.options.queryFn);t&&this.setOptions(t.options)}const p=new AbortController,y=t=>{Object.defineProperties(t,{[b.fetchSignal]:{value:p.signal,enumerable:!0},signal:{enumerable:!0,get:()=>((0,v.default)(this,c)[c]=!0,p.signal)}})},S=()=>{const t=(0,b.ensureQueryFn)(this.options,l),e=(()=>{const t={client:(0,v.default)(this,o)[o],queryKey:this.queryKey,meta:this.meta};return y(t),t})();return(0,v.default)(this,c)[c]=!1,this.options.persister?this.options.persister(t,e,this):t(e)},C=(()=>{const t={fetchOptions:l,options:this.options,queryKey:this.queryKey,client:(0,v.default)(this,o)[o],state:this.state,fetchFn:S};return y(t),t})();("infinite"===(0,v.default)(this,t)[t]?(0,O.infiniteQueryBehavior)(this.options.pages):this.options.behavior)?.onFetch(C,this),(0,v.default)(this,s)[s]=this.state,"idle"!==this.state.fetchStatus&&this.state.fetchMeta===C.fetchOptions?.meta||(0,v.default)(this,f)[f]({type:"fetch",meta:C.fetchOptions?.meta});const w=(0,v.default)(this,u)[u]=(0,F.createRetryer)({initialPromise:l?.initialPromise,fn:C.fetchFn,onCancel:t=>{t instanceof F.CancelledError&&t.revert&&this.setState({...(0,v.default)(this,s)[s],fetchStatus:"idle"}),p.abort()},onFail:(t,e)=>{(0,v.default)(this,f)[f]({type:"failed",failureCount:t,error:e})},onPause:()=>{(0,v.default)(this,f)[f]({type:"pause"})},onContinue:()=>{(0,v.default)(this,f)[f]({type:"continue"})},retry:C.options.retry,retryDelay:C.options.retryDelay,networkMode:C.options.networkMode,canRun:()=>!0}),U=(async()=>{try{const t=await w.promise;if(void 0===t)throw new Error(`${this.queryHash} data is undefined`);return this.setData(t),(0,v.default)(this,n)[n].config.onSuccess?.(t,this),(0,v.default)(this,n)[n].config.onSettled?.(t,this.state.error,this),t}catch(t){if(t instanceof F.CancelledError){if(t.silent){if((0,v.default)(this,u)[u]!==w&&(0,v.default)(this,h)[h])return(0,v.default)(this,h)[h];throw t}if(t.revert){if(void 0===this.state.data)throw t;return this.state.data}}throw(0,v.default)(this,f)[f]({type:"error",error:t}),(0,v.default)(this,n)[n].config.onError?.(t,this),(0,v.default)(this,n)[n].config.onSettled?.(this.state.data,t,this),t}finally{(0,v.default)(this,u)[u]===w&&((0,v.default)(this,u)[u]=void 0,(0,v.default)(this,h)[h]=void 0),this.scheduleGc()}})();return(0,v.default)(this,h)[h]=U,w.start(),U}});function U(t){this.state=(e=>{switch(t.type){case"failed":return{...e,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...e,fetchStatus:"paused"};case"continue":return{...e,fetchStatus:"fetching"};case"fetch":return{...e,...P(e.data,this.options),fetchMeta:t.meta??null};case"success":{const n={...e,...q(t.data,t.dataUpdatedAt),dataUpdateCount:e.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return(0,v.default)(this,s)[s]=t.manual?n:void 0,n}case"error":{const s=t.error;return{...e,error:s,errorUpdateCount:e.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:e.fetchFailureCount+1,fetchFailureReason:s,fetchStatus:"idle",status:"error",isInvalidated:!0}}case"invalidate":return{...e,isInvalidated:!0};case"setState":return{...e,...t.state}}})(this.state),S.notifyManager.batch(()=>{this.observers.slice().forEach(t=>{t.onQueryUpdate()}),(0,v.default)(this,n)[n].notify({query:this,type:"updated",action:t})})}function P(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:(0,F.canFetch)(e.networkMode)?"fetching":"paused",...void 0===t&&{error:null,status:"pending"}}}function q(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function R(t){const e="function"==typeof t.initialData?t.initialData():t.initialData,s=void 0!==e,n=s?"function"==typeof t.initialDataUpdatedAt?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:s?n??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:s?"success":"pending",fetchStatus:"idle"}}},1405,[1406,1407,1397,1408,1402,1409,1404]);
__d(function(g,r,i,a,m,_e,d){m.exports=function(e,t){if(!{}.hasOwnProperty.call(e,t))throw new TypeError("attempted to use private field on non-instance");return e},m.exports.__esModule=!0,m.exports.default=m.exports},1406,[]);
__d(function(g,r,i,a,m,_e,d){var e=0;m.exports=function(t){return"__private_"+e+++"_"+t},m.exports.__esModule=!0,m.exports.default=m.exports},1407,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"hasNextPage",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"hasPreviousPage",{enumerable:!0,get:function(){return c}}),Object.defineProperty(e,"infiniteQueryBehavior",{enumerable:!0,get:function(){return n}});var t=r(d[0]);function n(n){return{onFetch:(u,c)=>{const l=u.options,p=u.fetchOptions?.meta?.fetchMore?.direction,P=u.state.data?.pages||[],f=u.state.data?.pageParams||[];let h={pages:[],pageParams:[]},y=0;const v=async()=>{let c=!1;const v=u,b=(0,t.ensureQueryFn)(u.options,u.fetchOptions),w=async(n,s,o)=>{if(c)return Promise.reject(u.signal.reason);if(null==s&&n.pages.length)return Promise.resolve(n);const l=(()=>{const n={client:u.client,queryKey:u.queryKey,pageParam:s,direction:o?"backward":"forward",meta:u.options.meta};var l;return l=n,(0,t.addConsumeAwareSignal)(l,()=>u.signal,()=>c=!0,v[t.fetchSignal]),n})(),p=await b(l),{maxPages:P}=u.options,f=o?t.addToStart:t.addToEnd;return{pages:f(n.pages,p,P),pageParams:f(n.pageParams,s,P)}};if(p&&P.length){const t="backward"===p,n=t?o:s,u={pages:P,pageParams:f};h=await w(u,n(l,u),t)}else{const t=n??P.length;do{const t=0===y?void 0===f[0]?l.initialPageParam:f[0]:s(l,h);if(y>0&&null==t)break;h=await w(h,t),y++}while(y<t)}return h};u.options.persister?u.fetchFn=()=>u.options.persister?.(v,{client:u.client,queryKey:u.queryKey,meta:u.options.meta,signal:u.signal},c):u.fetchFn=v}}}function s(t,{pages:n,pageParams:s}){const o=n.length-1;return n.length>0?t.getNextPageParam(n[o],n,s[o],s):void 0}function o(t,{pages:n,pageParams:s}){return n.length>0?t.getPreviousPageParam?.(n[0],n,s[0],s):void 0}function u(t,n){return!!n&&null!=s(t,n)}function c(t,n){return!(!n||!t.getPreviousPageParam)&&null!=o(t,n)}},1408,[1397]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"Removable",{enumerable:!0,get:function(){return u}});var t=r(d[0]),c=r(d[1]),o=r(d[2]),u=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),(0,c.isValidTimeout)(this.gcTime)&&(this.#e=t.timeoutManager.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(t){this.gcTime=Math.max(this.gcTime||0,t??((0,o.isServer)()?1/0:3e5))}clearGcTimeout(){void 0!==this.#e&&(t.timeoutManager.clearTimeout(this.#e),this.#e=void 0)}}},1409,[1396,1397,1398]);
__d(function(g,r,i,a,m,_e,d){"use strict";var t,e,s,u,l,o,n,h,f,c,p,v,b,y,O,P,R,Q,w,j,S,V,C;function U(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"QueryObserver",{enumerable:!0,get:function(){return A}});var I=U(r(d[0])),T=U(r(d[1])),D=r(d[2]),E=r(d[3]),F=r(d[4]),M=r(d[5]),_=r(d[6]),q=r(d[7]),L=r(d[8]),A=(t=(0,T.default)("client"),e=(0,T.default)("currentQuery"),s=(0,T.default)("currentQueryInitialState"),u=(0,T.default)("currentResult"),l=(0,T.default)("currentResultState"),o=(0,T.default)("currentResultOptions"),n=(0,T.default)("selectError"),h=(0,T.default)("selectFn"),f=(0,T.default)("selectResult"),c=(0,T.default)("lastQueryWithDefinedData"),p=(0,T.default)("staleTimeoutId"),v=(0,T.default)("refetchIntervalId"),b=(0,T.default)("currentRefetchInterval"),y=(0,T.default)("trackedProps"),O=(0,T.default)("executeFetch"),P=(0,T.default)("shouldScheduleTimer"),R=(0,T.default)("updateStaleTimeout"),Q=(0,T.default)("computeRefetchInterval"),w=(0,T.default)("updateRefetchInterval"),j=(0,T.default)("updateTimers"),S=(0,T.default)("clearStaleTimeout"),V=(0,T.default)("clearRefetchInterval"),C=(0,T.default)("updateQuery"),class extends M.Subscribable{constructor(U,T){super(),Object.defineProperty(this,C,{value:K}),Object.defineProperty(this,V,{value:J}),Object.defineProperty(this,S,{value:G}),Object.defineProperty(this,j,{value:H}),Object.defineProperty(this,w,{value:B}),Object.defineProperty(this,Q,{value:z}),Object.defineProperty(this,R,{value:W}),Object.defineProperty(this,P,{value:x}),Object.defineProperty(this,O,{value:k}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,u,{writable:!0,value:void 0}),Object.defineProperty(this,l,{writable:!0,value:void 0}),Object.defineProperty(this,o,{writable:!0,value:void 0}),Object.defineProperty(this,n,{writable:!0,value:void 0}),Object.defineProperty(this,h,{writable:!0,value:void 0}),Object.defineProperty(this,f,{writable:!0,value:void 0}),Object.defineProperty(this,c,{writable:!0,value:void 0}),Object.defineProperty(this,p,{writable:!0,value:void 0}),Object.defineProperty(this,v,{writable:!0,value:void 0}),Object.defineProperty(this,b,{writable:!0,value:void 0}),Object.defineProperty(this,y,{writable:!0,value:new Set}),this.options=T,(0,I.default)(this,t)[t]=U,(0,I.default)(this,n)[n]=null,this.bindMethods(),this.setOptions(T)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){1===this.listeners.size&&((0,I.default)(this,e)[e].addObserver(this),X((0,I.default)(this,e)[e],this.options)?(0,I.default)(this,O)[O]():this.updateResult(),(0,I.default)(this,j)[j]())}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return Y((0,I.default)(this,e)[e],this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return Y((0,I.default)(this,e)[e],this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,(0,I.default)(this,S)[S](),(0,I.default)(this,V)[V](),(0,I.default)(this,e)[e].removeObserver(this)}setOptions(s){const u=this.options,l=(0,I.default)(this,e)[e];if(this.options=(0,I.default)(this,t)[t].defaultQueryOptions(s),void 0!==this.options.enabled&&"boolean"!=typeof this.options.enabled&&"function"!=typeof this.options.enabled&&"boolean"!=typeof(0,E.resolveQueryValue)(this.options.enabled,(0,I.default)(this,e)[e]))throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");(0,I.default)(this,C)[C](),(0,I.default)(this,e)[e].setOptions(this.options),u._defaulted&&!(0,E.shallowEqualObjects)(this.options,u)&&(0,I.default)(this,t)[t].getQueryCache().notify({type:"observerOptionsUpdated",query:(0,I.default)(this,e)[e],observer:this});const o=this.hasListeners();o&&Z((0,I.default)(this,e)[e],l,this.options,u)&&(0,I.default)(this,O)[O](),this.updateResult(),!o||(0,I.default)(this,e)[e]===l&&(0,E.resolveQueryValue)(this.options.enabled,(0,I.default)(this,e)[e])===(0,E.resolveQueryValue)(u.enabled,(0,I.default)(this,e)[e])&&(0,E.resolveQueryValue)(this.options.staleTime,(0,I.default)(this,e)[e])===(0,E.resolveQueryValue)(u.staleTime,(0,I.default)(this,e)[e])||(0,I.default)(this,R)[R]();const n=(0,I.default)(this,Q)[Q]();!o||(0,I.default)(this,e)[e]===l&&(0,E.resolveQueryValue)(this.options.enabled,(0,I.default)(this,e)[e])===(0,E.resolveQueryValue)(u.enabled,(0,I.default)(this,e)[e])&&n===(0,I.default)(this,b)[b]||(0,I.default)(this,w)[w](n)}getOptimisticResult(s){const n=(0,I.default)(this,t)[t].getQueryCache().build((0,I.default)(this,t)[t],s),h=this.createResult(n,s);return(0,E.shallowEqualObjects)(this.getCurrentResult(),h)||((0,I.default)(this,u)[u]=h,(0,I.default)(this,o)[o]=this.options,(0,I.default)(this,l)[l]=(0,I.default)(this,e)[e].state),h}getCurrentResult(){return(0,I.default)(this,u)[u]}trackResult(t,e){return new Proxy(t,{get:(t,s)=>(this.trackProp(s),e?.(s),Reflect.get(t,s))})}trackProp(t){(0,I.default)(this,y)[y].add(t)}getCurrentQuery(){return(0,I.default)(this,e)[e]}refetch({...t}={}){return this.fetch({...t})}fetchOptimistic(e){const s=(0,I.default)(this,t)[t].defaultQueryOptions(e),u=(0,I.default)(this,t)[t].getQueryCache().build((0,I.default)(this,t)[t],s);let l,o=()=>{};const n=new Promise(e=>{l=e,o=(0,I.default)(this,t)[t].getQueryCache().subscribe(t=>{"updated"===t.type&&t.query.queryHash===u.queryHash&&void 0!==u.state.data&&(o(),e(this.createResult(u,s)))})});return Promise.race([u.fetch(s).then(()=>{const t=this.createResult(u,s);return l?.(t),t}).finally(()=>{o()}),n])}fetch(t){return(0,I.default)(this,O)[O]({...t,cancelRefetch:t.cancelRefetch??!0}).then(()=>(this.updateResult(),(0,I.default)(this,u)[u]))}createResult(t,p){const v=(0,I.default)(this,e)[e],b=this.options,y=(0,I.default)(this,u)[u],O=(0,I.default)(this,l)[l],P=(0,I.default)(this,o)[o],R=t!==v?t.state:(0,I.default)(this,s)[s],{state:Q}=t;let w,j={...Q},S=!1;if(p._optimisticResults){const e=this.hasListeners(),s=!e&&X(t,p),u=e&&Z(t,v,p,b);(s||u)&&(j={...j,...(0,L.fetchState)(Q.data,t.options)}),"isRestoring"===p._optimisticResults&&(j.fetchStatus="idle")}let{error:V,errorUpdatedAt:C,status:U}=j;w=j.data;let T=!1;if(void 0!==p.placeholderData&&void 0===w&&"pending"===U){let t;y?.isPlaceholderData&&p.placeholderData===P?.placeholderData?(t=y.data,T=!0):t="function"==typeof p.placeholderData?p.placeholderData((0,I.default)(this,c)[c]?.state.data,(0,I.default)(this,c)[c]):p.placeholderData,void 0!==t&&(U="success",w=(0,E.replaceData)(y?.data,t,p),S=!0)}if(p.select&&void 0!==w&&!T)if(y&&w===O?.data&&p.select===(0,I.default)(this,h)[h])w=(0,I.default)(this,f)[f];else try{(0,I.default)(this,h)[h]=p.select,w=p.select(w),w=(0,E.replaceData)(y?.data,w,p),(0,I.default)(this,f)[f]=w,(0,I.default)(this,n)[n]=null}catch(t){(0,I.default)(this,n)[n]=t}else void 0===w&&((0,I.default)(this,n)[n]=null);(0,I.default)(this,n)[n]&&(V=(0,I.default)(this,n)[n],w=(0,I.default)(this,f)[f],C=y?.error===V?y.errorUpdatedAt:Date.now(),U="error",S=!1);const D="fetching"===j.fetchStatus,F="pending"===U,M="error"===U,_=F&&D,q=void 0!==w;return{status:U,fetchStatus:j.fetchStatus,isPending:F,isSuccess:"success"===U,isError:M,isInitialLoading:_,isLoading:_,data:w,dataUpdatedAt:j.dataUpdatedAt,error:V,errorUpdatedAt:C,failureCount:j.fetchFailureCount,failureReason:j.fetchFailureReason,errorUpdateCount:j.errorUpdateCount,isFetched:t.isFetched(),isFetchedAfterMount:j.dataUpdateCount>R.dataUpdateCount||j.errorUpdateCount>R.errorUpdateCount,isFetching:D,isRefetching:D&&!F,isLoadingError:M&&!q,isPaused:"paused"===j.fetchStatus,isPlaceholderData:S,isRefetchError:M&&q,isStale:$(t,p),refetch:this.refetch,isEnabled:!1!==(0,E.resolveQueryValue)(p.enabled,t)}}updateResult(){const s=(0,I.default)(this,u)[u],n=this.createResult((0,I.default)(this,e)[e],this.options);if((0,I.default)(this,l)[l]=(0,I.default)(this,e)[e].state,(0,I.default)(this,o)[o]=this.options,void 0!==(0,I.default)(this,l)[l].data&&((0,I.default)(this,c)[c]=(0,I.default)(this,e)[e]),(0,E.shallowEqualObjects)(n,s))return;(0,I.default)(this,u)[u]=n;const h=(()=>{if(!s)return!0;const{notifyOnChangeProps:t}=this.options,e="function"==typeof t?t():t;if("all"===e||!e&&!(0,I.default)(this,y)[y].size)return!0;if(this.options.throwOnError&&(0,I.default)(this,u)[u].error!==s.error)return!0;for(const t of e??(0,I.default)(this,y)[y])if((0,I.default)(this,u)[u][t]!==s[t])return!0;return!1})();q.notifyManager.batch(()=>{h&&this.listeners.forEach(t=>{t((0,I.default)(this,u)[u])}),(0,I.default)(this,t)[t].getQueryCache().notify({query:(0,I.default)(this,e)[e],type:"observerResultsUpdated"})})}onQueryUpdate(){this.updateResult(),this.hasListeners()&&(0,I.default)(this,j)[j]()}});function k(t){(0,I.default)(this,C)[C]();let s=(0,I.default)(this,e)[e].fetch(this.options,t);return t?.throwOnError||(s=s.catch(E.noop)),s}function x(t){return!(0,F.isServer)()&&!1!==(0,E.resolveQueryValue)(this.options.enabled,(0,I.default)(this,e)[e])&&(0,E.isValidTimeout)(t)}function W(){(0,I.default)(this,S)[S]();const t=(0,E.resolveQueryValue)(this.options.staleTime,(0,I.default)(this,e)[e]);if((0,I.default)(this,u)[u].isStale||!(0,I.default)(this,P)[P](t))return;const s=(0,E.timeUntilStale)((0,I.default)(this,u)[u].dataUpdatedAt,t)+1;(0,I.default)(this,p)[p]=D.timeoutManager.setTimeout(()=>{(0,I.default)(this,u)[u].isStale||this.updateResult()},s)}function z(){return(0,E.resolveQueryValue)(this.options.refetchInterval,(0,I.default)(this,e)[e])??!1}function B(t){(0,I.default)(this,V)[V](),(0,I.default)(this,b)[b]=t,0!==(0,I.default)(this,b)[b]&&(0,I.default)(this,P)[P]((0,I.default)(this,b)[b])&&((0,I.default)(this,v)[v]=D.timeoutManager.setInterval(()=>{(this.options.refetchIntervalInBackground||_.focusManager.isFocused())&&(0,I.default)(this,O)[O]()},(0,I.default)(this,b)[b]))}function H(){(0,I.default)(this,R)[R](),(0,I.default)(this,w)[w]((0,I.default)(this,Q)[Q]())}function G(){void 0!==(0,I.default)(this,p)[p]&&(D.timeoutManager.clearTimeout((0,I.default)(this,p)[p]),(0,I.default)(this,p)[p]=void 0)}function J(){void 0!==(0,I.default)(this,v)[v]&&(D.timeoutManager.clearInterval((0,I.default)(this,v)[v]),(0,I.default)(this,v)[v]=void 0)}function K(){const u=(0,I.default)(this,t)[t].getQueryCache().build((0,I.default)(this,t)[t],this.options);if(u===(0,I.default)(this,e)[e])return;const l=(0,I.default)(this,e)[e];(0,I.default)(this,e)[e]=u,(0,I.default)(this,s)[s]=u.state,this.hasListeners()&&(l?.removeObserver(this),u.addObserver(this))}function N(t,e){return!1!==(0,E.resolveQueryValue)(e.enabled,t)&&void 0===t.state.data&&!("error"===t.state.status&&!1===(0,E.resolveQueryValue)(e.retryOnMount,t))}function X(t,e){return N(t,e)||void 0!==t.state.data&&Y(t,e,e.refetchOnMount)}function Y(t,e,s){if(!1!==(0,E.resolveQueryValue)(e.enabled,t)&&"static"!==(0,E.resolveQueryValue)(e.staleTime,t)){const u=(0,E.resolveQueryValue)(s,t);return"always"===u||!1!==u&&$(t,e)}return!1}function Z(t,e,s,u){return(t!==e||!1===(0,E.resolveQueryValue)(u.enabled,t))&&(!s.suspense||"error"!==t.state.status)&&$(t,s)}function $(t,e){return!1!==(0,E.resolveQueryValue)(e.enabled,t)&&t.isStaleByTime((0,E.resolveQueryValue)(e.staleTime,t))}},1410,[1406,1407,1396,1397,1398,1400,1399,1402,1405]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"InfiniteQueryObserver",{enumerable:!0,get:function(){return c}});var t=r(d[0]),s=r(d[1]),c=class extends s.QueryObserver{constructor(t,s){super(t,s)}bindMethods(){super.bindMethods(),this.fetchNextPage=this.fetchNextPage.bind(this),this.fetchPreviousPage=this.fetchPreviousPage.bind(this)}setOptions(t){t._type="infinite",super.setOptions(t)}getOptimisticResult(t){return t._type="infinite",super.getOptimisticResult(t)}fetchNextPage(t){return this.fetch({...t,meta:{fetchMore:{direction:"forward"}}})}fetchPreviousPage(t){return this.fetch({...t,meta:{fetchMore:{direction:"backward"}}})}createResult(s,c){const{state:h}=s,n=super.createResult(s,c),{isFetching:o,isRefetching:u,isError:f,isRefetchError:P}=n,p=h.fetchMeta?.fetchMore?.direction,v=f&&"forward"===p,b=o&&"forward"===p,x=f&&"backward"===p,N=o&&"backward"===p;return{...n,fetchNextPage:this.fetchNextPage,fetchPreviousPage:this.fetchPreviousPage,hasNextPage:(0,t.hasNextPage)(c,h.data),hasPreviousPage:(0,t.hasPreviousPage)(c,h.data),isFetchNextPageError:v,isFetchingNextPage:b,isFetchPreviousPageError:x,isFetchingPreviousPage:N,isRefetchError:P&&!v&&!x,isRefetching:u&&!b&&!N}}}},1411,[1408,1410]);
__d(function(g,r,i,a,m,_e,d){"use strict";var t,e,s,o,n;function u(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"Mutation",{enumerable:!0,get:function(){return v}}),Object.defineProperty(_e,"getDefaultState",{enumerable:!0,get:function(){return b}});var l=u(r(d[0])),h=u(r(d[1])),c=r(d[2]),f=r(d[3]),p=r(d[4]),v=(t=(0,h.default)("client"),e=(0,h.default)("observers"),s=(0,h.default)("mutationCache"),o=(0,h.default)("retryer"),n=(0,h.default)("dispatch"),class extends f.Removable{constructor(u){super(),Object.defineProperty(this,n,{value:y}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,o,{writable:!0,value:void 0}),(0,l.default)(this,t)[t]=u.client,this.mutationId=u.mutationId,(0,l.default)(this,s)[s]=u.mutationCache,(0,l.default)(this,e)[e]=[],this.state=u.state||b(),this.setOptions(u.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){(0,l.default)(this,e)[e].includes(t)||((0,l.default)(this,e)[e].push(t),this.clearGcTimeout(),(0,l.default)(this,s)[s].notify({type:"observerAdded",mutation:this,observer:t}))}removeObserver(t){(0,l.default)(this,e)[e]=(0,l.default)(this,e)[e].filter(e=>e!==t),this.scheduleGc(),(0,l.default)(this,s)[s].notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){(0,l.default)(this,e)[e].length||("pending"===this.state.status?this.scheduleGc():(0,l.default)(this,s)[s].remove(this))}continue(){return(0,l.default)(this,o)[o]?.continue()??("pending"===this.state.status?this.execute(this.state.variables):Promise.resolve())}async execute(e){const u=()=>{(0,l.default)(this,n)[n]({type:"continue"})},h={client:(0,l.default)(this,t)[t],meta:this.options.meta,mutationKey:this.options.mutationKey},c=(0,l.default)(this,o)[o]=(0,p.createRetryer)({fn:()=>this.options.mutationFn?this.options.mutationFn(e,h):Promise.reject(new Error("No mutationFn found")),onFail:(t,e)=>{(0,l.default)(this,n)[n]({type:"failed",failureCount:t,error:e})},onPause:()=>{(0,l.default)(this,n)[n]({type:"pause"})},onContinue:u,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>(0,l.default)(this,s)[s].canRun(this)}),f="pending"===this.state.status,v=!c.canStart();try{if(f)u();else{(0,l.default)(this,n)[n]({type:"pending",variables:e,isPaused:v}),(0,l.default)(this,s)[s].config.onMutate&&await(0,l.default)(this,s)[s].config.onMutate(e,this,h);const t=await(this.options.onMutate?.(e,h));t!==this.state.context&&(0,l.default)(this,n)[n]({type:"pending",context:t,variables:e,isPaused:v})}this.state.isPaused&&c.canStart()&&u();const t=await c.start();return await((0,l.default)(this,s)[s].config.onSuccess?.(t,e,this.state.context,this,h)),await(this.options.onSuccess?.(t,e,this.state.context,h)),await((0,l.default)(this,s)[s].config.onSettled?.(t,null,this.state.variables,this.state.context,this,h)),await(this.options.onSettled?.(t,null,e,this.state.context,h)),(0,l.default)(this,n)[n]({type:"success",data:t}),t}catch(t){try{await((0,l.default)(this,s)[s].config.onError?.(t,e,this.state.context,this,h))}catch(t){Promise.reject(t)}try{await(this.options.onError?.(t,e,this.state.context,h))}catch(t){Promise.reject(t)}try{await((0,l.default)(this,s)[s].config.onSettled?.(void 0,t,this.state.variables,this.state.context,this,h))}catch(t){Promise.reject(t)}try{await(this.options.onSettled?.(void 0,t,e,this.state.context,h))}catch(t){Promise.reject(t)}throw(0,l.default)(this,n)[n]({type:"error",error:t}),t}finally{(0,l.default)(this,o)[o]===c&&((0,l.default)(this,o)[o]=void 0),(0,l.default)(this,s)[s].runNext(this)}}});function y(t){this.state=(e=>{switch(t.type){case"failed":return{...e,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...e,isPaused:!0};case"continue":return{...e,isPaused:!1};case"pending":return{...e,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...e,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...e,data:void 0,error:t.error,failureCount:e.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}})(this.state),c.notifyManager.batch(()=>{(0,l.default)(this,e)[e].forEach(e=>{e.onMutationUpdate(t)}),(0,l.default)(this,s)[s].notify({mutation:this,type:"updated",action:t})})}function b(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}},1412,[1406,1407,1402,1409,1404]);
__d(function(g,r,i,a,_m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"MutationCache",{enumerable:!0,get:function(){return c}});var t=r(d[0]),s=r(d[1]),n=r(d[2]),o=r(d[3]),c=class extends s.Subscribable{#t;#e;#s;constructor(t={}){super(),this.config=t,this.#t=new Set,this.#e=new Map,this.#s=0}build(t,s,n){const c=new o.Mutation({client:t,mutationCache:this,mutationId:++this.#s,options:t.defaultMutationOptions(s),state:n});return this.add(c),c}add(t){this.#t.add(t);const s=u(t);if("string"==typeof s){const n=this.#e.get(s);n?n.push(t):this.#e.set(s,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){const s=u(t);if("string"==typeof s){const n=this.#e.get(s);if(n)if(n.length>1){const s=n.indexOf(t);-1!==s&&n.splice(s,1)}else n[0]===t&&this.#e.delete(s)}}this.notify({type:"removed",mutation:t})}canRun(t){const s=u(t);if("string"==typeof s){const n=this.#e.get(s)?.find(t=>"pending"===t.state.status);return!n||n===t}return!0}runNext(t){const s=u(t);return"string"==typeof s?this.#e.get(s)?.find(s=>s!==t&&s.state.isPaused)?.continue()??Promise.resolve():Promise.resolve()}clear(){n.notifyManager.batch(()=>{const t=this.getAll();this.#t.clear(),this.#e.clear(),t.forEach(t=>{this.notify({type:"removed",mutation:t})})})}getAll(){return Array.from(this.#t)}find(s){const n={exact:!0,...s};return this.getAll().find(s=>(0,t.matchMutation)(n,s))}findAll(s={}){return this.getAll().filter(n=>(0,t.matchMutation)(s,n))}notify(t){n.notifyManager.batch(()=>{this.listeners.forEach(s=>{s(t)})})}resumePausedMutations(){const s=this.getAll().filter(t=>t.state.isPaused);return n.notifyManager.batch(()=>Promise.all(s.map(s=>s.continue().catch(t.noop))))}};function u(t){return t.options.scope?.id}},1413,[1397,1400,1402,1412]);
__d(function(g,r,i,a,m,_e,d){"use strict";var t,e,s,u,o,n;function h(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"MutationObserver",{enumerable:!0,get:function(){return y}});var l=h(r(d[0])),f=h(r(d[1])),c=r(d[2]),b=r(d[3]),p=r(d[4]),v=r(d[5]),y=(t=(0,f.default)("client"),e=(0,f.default)("currentResult"),s=(0,f.default)("currentMutation"),u=(0,f.default)("mutateOptions"),o=(0,f.default)("updateResult"),n=(0,f.default)("notify"),class extends b.Subscribable{constructor(h,f){super(),Object.defineProperty(this,n,{value:j}),Object.defineProperty(this,o,{value:O}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,u,{writable:!0,value:void 0}),(0,l.default)(this,t)[t]=h,this.setOptions(f),this.bindMethods(),(0,l.default)(this,o)[o]()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){const u=this.options;this.options=(0,l.default)(this,t)[t].defaultMutationOptions(e),(0,c.shallowEqualObjects)(this.options,u)||(0,l.default)(this,t)[t].getMutationCache().notify({type:"observerOptionsUpdated",mutation:(0,l.default)(this,s)[s],observer:this}),u?.mutationKey&&this.options.mutationKey&&(0,c.hashKey)(u.mutationKey)!==(0,c.hashKey)(this.options.mutationKey)?this.reset():"pending"===(0,l.default)(this,s)[s]?.state.status&&(0,l.default)(this,s)[s].setOptions(this.options)}onSubscribe(){1===this.listeners.size&&(0,l.default)(this,s)[s]&&((0,l.default)(this,s)[s].addObserver(this),(0,l.default)(this,o)[o]())}onUnsubscribe(){this.hasListeners()||(0,l.default)(this,s)[s]?.removeObserver(this)}onMutationUpdate(t){(0,l.default)(this,o)[o](),(0,l.default)(this,n)[n](t)}getCurrentResult(){return(0,l.default)(this,e)[e]}reset(){(0,l.default)(this,s)[s]?.removeObserver(this),(0,l.default)(this,s)[s]=void 0,(0,l.default)(this,o)[o](),(0,l.default)(this,n)[n]()}mutate(e,o){return(0,l.default)(this,u)[u]=o,(0,l.default)(this,s)[s]?.removeObserver(this),(0,l.default)(this,s)[s]=(0,l.default)(this,t)[t].getMutationCache().build((0,l.default)(this,t)[t],this.options),(0,l.default)(this,s)[s].addObserver(this),(0,l.default)(this,s)[s].execute(e)}});function O(){const t=(0,l.default)(this,s)[s]?.state??(0,v.getDefaultState)();(0,l.default)(this,e)[e]={...t,isPending:"pending"===t.status,isSuccess:"success"===t.status,isError:"error"===t.status,isIdle:"idle"===t.status,mutate:this.mutate,reset:this.reset}}function j(s){p.notifyManager.batch(()=>{const o=(0,l.default)(this,u)[u];if(o&&this.hasListeners()){const u=(0,l.default)(this,e)[e].variables,n=(0,l.default)(this,e)[e].context,h={client:(0,l.default)(this,t)[t],meta:this.options.meta,mutationKey:this.options.mutationKey};if("success"===s?.type){try{o.onSuccess?.(s.data,u,n,h)}catch(t){Promise.reject(t)}try{o.onSettled?.(s.data,null,u,n,h)}catch(t){Promise.reject(t)}}else if("error"===s?.type){try{o.onError?.(s.error,u,n,h)}catch(t){Promise.reject(t)}try{o.onSettled?.(void 0,s.error,u,n,h)}catch(t){Promise.reject(t)}}}this.listeners.forEach(t=>{t((0,l.default)(this,e)[e])})})}},1414,[1406,1407,1397,1400,1402,1412]);
__d(function(g,_r,_i,a,_m,_e,d){"use strict";var e,t,s,i,u,r,l,f,n,o,h,c,b,p,v,y;function O(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"QueriesObserver",{enumerable:!0,get:function(){return M}});var P=O(_r(d[0])),j=O(_r(d[1])),m=_r(d[2]),w=_r(d[3]),Q=_r(d[4]),E=_r(d[5]);function R(e,t){const s=new Set(t);return e.filter(e=>!s.has(e))}var M=(e=(0,j.default)("client"),t=(0,j.default)("result"),s=(0,j.default)("queries"),i=(0,j.default)("options"),u=(0,j.default)("observers"),r=(0,j.default)("combinedResult"),l=(0,j.default)("lastCombine"),f=(0,j.default)("lastResult"),n=(0,j.default)("lastQueryHashes"),o=(0,j.default)("observerMatches"),h=(0,j.default)("trackResult"),c=(0,j.default)("combineResult"),b=(0,j.default)("shouldSkipCombine"),p=(0,j.default)("findMatchingObservers"),v=(0,j.default)("onUpdate"),y=(0,j.default)("notify"),class extends w.Subscribable{constructor(O,j,m){super(),Object.defineProperty(this,y,{value:H}),Object.defineProperty(this,v,{value:k}),Object.defineProperty(this,p,{value:_}),Object.defineProperty(this,b,{value:S}),Object.defineProperty(this,c,{value:C}),Object.defineProperty(this,h,{value:q}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,i,{writable:!0,value:void 0}),Object.defineProperty(this,u,{writable:!0,value:void 0}),Object.defineProperty(this,r,{writable:!0,value:void 0}),Object.defineProperty(this,l,{writable:!0,value:void 0}),Object.defineProperty(this,f,{writable:!0,value:void 0}),Object.defineProperty(this,n,{writable:!0,value:void 0}),Object.defineProperty(this,o,{writable:!0,value:[]}),(0,P.default)(this,e)[e]=O,(0,P.default)(this,i)[i]=m,(0,P.default)(this,s)[s]=[],(0,P.default)(this,u)[u]=[],(0,P.default)(this,t)[t]=[],this.setQueries(j)}onSubscribe(){1===this.listeners.size&&(0,P.default)(this,u)[u].forEach(e=>{e.subscribe(t=>{(0,P.default)(this,v)[v](e,t)})})}onUnsubscribe(){this.listeners.size||this.destroy()}destroy(){this.listeners=new Set,(0,P.default)(this,u)[u].forEach(e=>{e.destroy()})}setQueries(e,r){(0,P.default)(this,s)[s]=e,(0,P.default)(this,i)[i]=r,Q.notifyManager.batch(()=>{const e=(0,P.default)(this,u)[u],i=(0,P.default)(this,p)[p]((0,P.default)(this,s)[s]);i.forEach(e=>e.observer.setOptions(e.defaultedQueryOptions));const r=i.map(e=>e.observer),l=r.map(e=>e.getCurrentResult()),f=e.length!==r.length,n=r.some((t,s)=>t!==e[s]),h=f||n,c=!!h||l.some((e,s)=>{const i=(0,P.default)(this,t)[t][s];return!i||!(0,m.shallowEqualObjects)(e,i)});(h||c)&&(h&&((0,P.default)(this,o)[o]=i,(0,P.default)(this,u)[u]=r),(0,P.default)(this,t)[t]=l,this.hasListeners()&&(h&&(R(e,r).forEach(e=>{e.destroy()}),R(r,e).forEach(e=>{e.subscribe(t=>{(0,P.default)(this,v)[v](e,t)})})),(0,P.default)(this,y)[y]()))})}getCurrentResult(){return(0,P.default)(this,t)[t]}getQueries(){return(0,P.default)(this,u)[u].map(e=>e.getCurrentQuery())}getObservers(){return(0,P.default)(this,u)[u]}getOptimisticResult(e,t){const s=(0,P.default)(this,p)[p](e),i=s.map(e=>e.observer.getOptimisticResult(e.defaultedQueryOptions)),u=s.map(e=>e.defaultedQueryOptions.queryHash);return[i,e=>(0,P.default)(this,c)[c](e??i,t,u),()=>(0,P.default)(this,h)[h](i,s)]}});function q(e,t){const s=new Set;return t.map((i,u)=>{const r=e[u];return i.defaultedQueryOptions.notifyOnChangeProps?r:i.observer.trackResult(r,e=>{s.has(e)||(s.add(e),t.forEach(t=>{t.observer.trackProp(e)}))})})}function C(e,s,i){if(s){const u=(0,P.default)(this,n)[n],o=void 0!==i&&void 0!==u&&(u.length!==i.length||i.some((e,t)=>e!==u[t]));return((0,P.default)(this,t)[t]!==(0,P.default)(this,f)[f]||o||s!==(0,P.default)(this,l)[l])&&((0,P.default)(this,l)[l]=s,(0,P.default)(this,f)[f]=(0,P.default)(this,t)[t],void 0!==i&&((0,P.default)(this,n)[n]=i),(0,P.default)(this,r)[r]=(0,m.replaceEqualDeep)((0,P.default)(this,r)[r],s(e))),(0,P.default)(this,r)[r]}return e}function S(){return!(0,P.default)(this,i)[i]?.combine||(0,P.default)(this,u)[u].some((e,s)=>e.options.suspense&&void 0===(0,P.default)(this,t)[t][s]?.data)}function _(t){const s=new Map;(0,P.default)(this,u)[u].forEach(e=>{const t=e.options.queryHash;if(!t)return;const i=s.get(t);i?i.push(e):s.set(t,[e])});const i=[];return t.forEach(t=>{const u=(0,P.default)(this,e)[e].defaultQueryOptions(t),r=s.get(u.queryHash)?.shift()??new E.QueryObserver((0,P.default)(this,e)[e],u);i.push({defaultedQueryOptions:u,observer:r})}),i}function k(e,s){const i=(0,P.default)(this,u)[u].indexOf(e);-1!==i&&((0,P.default)(this,t)[t]=(0,P.default)(this,t)[t].slice(),(0,P.default)(this,t)[t][i]=s,(0,P.default)(this,y)[y]())}function H(){if(this.hasListeners()){const e=(0,P.default)(this,b)[b](),s=(0,P.default)(this,r)[r],u=e?s:(0,P.default)(this,c)[c]((0,P.default)(this,h)[h]((0,P.default)(this,t)[t],(0,P.default)(this,o)[o]),(0,P.default)(this,i)[i]?.combine);(e||s!==u)&&Q.notifyManager.batch(()=>{this.listeners.forEach(e=>{e((0,P.default)(this,t)[t])})})}}},1415,[1406,1407,1397,1400,1402,1410]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"QueryCache",{enumerable:!0,get:function(){return h}});var t=r(d[0]),s=r(d[1]),n=r(d[2]),u=r(d[3]),h=class extends s.Subscribable{#e;constructor(t={}){super(),this.config=t,this.#e=new Map}build(s,n,h){const o=n.queryKey,y=n.queryHash??(0,t.hashQueryKeyByOptions)(o,n);let l=this.get(y);return l||(l=new u.Query({client:s,queryKey:o,queryHash:y,options:s.defaultQueryOptions(n),state:h,defaultOptions:s.getQueryDefaults(o)}),this.add(l)),l}add(t){this.#e.has(t.queryHash)||(this.#e.set(t.queryHash,t),this.notify({type:"added",query:t}))}remove(t){this.#e.get(t.queryHash)===t&&(t.destroy(),this.#e.delete(t.queryHash),this.notify({type:"removed",query:t}))}clear(){n.notifyManager.batch(()=>{this.getAll().forEach(t=>{this.remove(t)})})}get(t){return this.#e.get(t)}getAll(){return[...this.#e.values()]}find(s){const n={exact:!0,...s};return this.getAll().find(s=>(0,t.matchQuery)(n,s))}findAll(s={}){const n=this.getAll();return Object.keys(s).length>0?n.filter(n=>(0,t.matchQuery)(s,n)):n}notify(t){n.notifyManager.batch(()=>{this.listeners.forEach(s=>{s(t)})})}onFocus(){n.notifyManager.batch(()=>{this.getAll().forEach(t=>{t.onFocus()})})}onOnline(){n.notifyManager.batch(()=>{this.getAll().forEach(t=>{t.onOnline()})})}}},1416,[1397,1400,1402,1405]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"QueryClient",{enumerable:!0,get:function(){return c}});var t=r(d[0]),s=r(d[1]),u=r(d[2]),n=r(d[3]),h=r(d[4]),o=r(d[5]),c=class{#e;#t;#s;#u;#a;#r;#i;#n;constructor(t={}){this.#e=t.queryCache||new o.QueryCache,this.#t=t.mutationCache||new h.MutationCache,this.#s=t.defaultOptions||{},this.#u=new Map,this.#a=new Map,this.#r=0}mount(){this.#r++,1===this.#r&&(this.#i=s.focusManager.subscribe(async t=>{t&&(await this.resumePausedMutations(),this.#e.onFocus())}),this.#n=n.onlineManager.subscribe(async t=>{t&&(await this.resumePausedMutations(),this.#e.onOnline())}))}unmount(){this.#r--,0===this.#r&&(this.#i?.(),this.#i=void 0,this.#n?.(),this.#n=void 0)}isFetching(t){return this.#e.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#t.findAll({...t,status:"pending"}).length}getQueryData(t){const s=this.defaultQueryOptions({queryKey:t});return this.#e.get(s.queryHash)?.state.data}ensureQueryData(s){const u=this.defaultQueryOptions(s),n=this.#e.build(this,u),h=n.state.data;return void 0===h?this.fetchQuery(s):(s.revalidateIfStale&&n.isStaleByTime((0,t.resolveQueryValue)(u.staleTime,n))&&this.prefetchQuery(u),Promise.resolve(h))}getQueriesData(t){return this.#e.findAll(t).map(({queryKey:t,state:s})=>[t,s.data])}setQueryData(s,u,n){const h=this.defaultQueryOptions({queryKey:s}),o=this.#e.get(h.queryHash)?.state.data,c=(0,t.functionalUpdate)(u,o);if(void 0!==c)return this.#e.build(this,h).setData(c,{...n,manual:!0})}setQueriesData(t,s,n){return u.notifyManager.batch(()=>this.#e.findAll(t).map(({queryKey:t})=>[t,this.setQueryData(t,s,n)]))}getQueryState(t){const s=this.defaultQueryOptions({queryKey:t});return this.#e.get(s.queryHash)?.state}removeQueries(t){const s=this.#e;u.notifyManager.batch(()=>{s.findAll(t).forEach(t=>{s.remove(t)})})}resetQueries(t,s){const n=this.#e;return u.notifyManager.batch(()=>{const u=n.findAll(t),h=new Set(u);return u.forEach(t=>{t.reset()}),this.refetchQueries({type:"active",predicate:t=>h.has(t)},s)})}cancelQueries(s,n={}){const h={revert:!0,...n},o=u.notifyManager.batch(()=>this.#e.findAll(s).map(t=>t.cancel(h)));return Promise.all(o).then(t.noop).catch(t.noop)}invalidateQueries(t,s={}){return u.notifyManager.batch(()=>(this.#e.findAll(t).forEach(t=>{t.invalidate()}),"none"===t?.refetchType?Promise.resolve():this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},s)))}refetchQueries(s,n={}){const h={...n,cancelRefetch:n.cancelRefetch??!0},o=u.notifyManager.batch(()=>this.#e.findAll(s).filter(t=>!t.isDisabled()&&!t.isStatic()).map(s=>{let u=s.fetch(void 0,h);const n="paused"===s.state.fetchStatus;return h.throwOnError&&!n||(u=u.catch(t.noop)),n?Promise.resolve():u}));return Promise.all(o).then(t.noop)}async query(s){const u=this.defaultQueryOptions(s);void 0===u.retry&&(u.retry=!1);const n=this.#e.build(this,u),h=n.isStaleByTime((0,t.resolveQueryValue)(u.staleTime,n))?await n.fetch(u):n.state.data,o=u.select;return o?o(h):h}fetchQuery(s){const u=this.defaultQueryOptions(s);void 0===u.retry&&(u.retry=!1);const n=this.#e.build(this,u);return n.isStaleByTime((0,t.resolveQueryValue)(u.staleTime,n))?n.fetch(u):Promise.resolve(n.state.data)}prefetchQuery(s){return this.fetchQuery(s).then(t.noop).catch(t.noop)}infiniteQuery(t){return t._type="infinite",this.query(t)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(s){return this.fetchInfiniteQuery(s).then(t.noop).catch(t.noop)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){return n.onlineManager.isOnline()?this.#t.resumePausedMutations():Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#t}getDefaultOptions(){return this.#s}setDefaultOptions(t){this.#s=t}setQueryDefaults(s,u){this.#u.set((0,t.hashKey)(s),{queryKey:s,defaultOptions:u})}getQueryDefaults(s){const u=[...this.#u.values()],n={};return u.forEach(u=>{(0,t.partialMatchKey)(s,u.queryKey)&&Object.assign(n,u.defaultOptions)}),n}setMutationDefaults(s,u){this.#a.set((0,t.hashKey)(s),{mutationKey:s,defaultOptions:u})}getMutationDefaults(s){const u=[...this.#a.values()],n={};return u.forEach(u=>{(0,t.partialMatchKey)(s,u.mutationKey)&&Object.assign(n,u.defaultOptions)}),n}defaultQueryOptions(s){if(s._defaulted)return s;const u={...this.#s.queries,...this.getQueryDefaults(s.queryKey),...s,_defaulted:!0};return u.queryHash||(u.queryHash=(0,t.hashQueryKeyByOptions)(u.queryKey,u)),void 0===u.refetchOnReconnect&&(u.refetchOnReconnect="always"!==u.networkMode),void 0===u.throwOnError&&(u.throwOnError=!!u.suspense),!u.networkMode&&u.persister&&(u.networkMode="offlineFirst"),u.queryFn===t.skipToken&&(u.enabled=!1),u}defaultMutationOptions(t){return t?._defaulted?t:{...this.#s.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#e.clear(),this.#t.clear()}}},1417,[1397,1399,1402,1403,1413,1416]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"streamedQuery",{enumerable:!0,get:function(){return n}});var t=r(d[0]);function n({streamFn:n,refetchMode:c="reset",reducer:u=(n,c)=>(0,t.addToEnd)(n,c),initialValue:o=[]}){return async y=>{const s=y[t.fetchSignal];if(s?.aborted)return o;const l=y.client.getQueryCache().find({queryKey:y.queryKey,exact:!0}),f=!!l&&l.isFetched();f&&"reset"===c&&l.setState({...l.resetState,fetchStatus:"fetching"});let q=o,K=!1;const b=(0,t.addConsumeAwareSignal)({client:y.client,meta:y.meta,queryKey:y.queryKey,pageParam:y.pageParam,direction:y.direction},()=>y.signal,()=>K=!0,s),h=()=>K||!0===s?.aborted,p=await n(b),Q=f&&"replace"===c;for await(const t of p){if(h())break;Q?q=u(q,t):y.client.setQueryData(y.queryKey,n=>u(void 0===n?o:n,t))}Q&&!h()&&y.client.setQueryData(y.queryKey,q);const S=y.client.getQueryData(y.queryKey);return void 0===S?o:S}}},1418,[1397]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"dataTagErrorSymbol",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"dataTagSymbol",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"unsetMarker",{enumerable:!0,get:function(){return o}});const t=Symbol(),n=Symbol(),o=Symbol()},1419,[]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"IsRestoringProvider",{enumerable:!0,get:function(){return o}}),Object.defineProperty(_e,"useIsRestoring",{enumerable:!0,get:function(){return n}});var e=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var o=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,o.get?o:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[0]));const t=e.createContext(!1),n=()=>e.useContext(t),o=t.Provider},1420,[12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"QueryErrorResetBoundary",{enumerable:!0,get:function(){return c}}),Object.defineProperty(_e,"useQueryErrorResetBoundary",{enumerable:!0,get:function(){return o}});var e=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[0])),t=r(_d[1]);function n(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}const u=e.createContext(n()),o=()=>e.useContext(u),c=({children:o})=>{const[c]=e.useState(()=>n());return(0,t.jsx)(u.Provider,{value:c,children:"function"==typeof o?o(c):o})}},1421,[12,6]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useQueries",{enumerable:!0,get:function(){return l}});var e=r(_d[0]),t=r(_d[1]),s=r(_d[2]),u=r(_d[3]),n=r(_d[4]),o=r(_d[5]),c=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(s){if('default'!==s){var u=Object.getOwnPropertyDescriptor(e,s);Object.defineProperty(t,s,u.get?u:{enumerable:!0,get:function(){return e[s]}})}}),t.default=e,t})(r(_d[6]));function l({queries:l,...f},y){const d=(0,e.useQueryClient)(y),p=(0,t.useIsRestoring)(),b=(0,s.useQueryErrorResetBoundary)(),h=!1!==f.subscribed,O=c.useMemo(()=>l.map(e=>{const t=d.defaultQueryOptions(e);return t._optimisticResults=p?"isRestoring":h?"optimistic":void 0,t}),[l,d,p,h]);O.forEach(e=>{(0,n.ensureSuspenseTimers)(e);const t=d.getQueryCache().get(e.queryHash);(0,u.ensurePreventErrorBoundaryRetry)(e,b,t)}),(0,u.useClearResetErrorBoundary)(b);const[E]=c.useState(()=>new o.QueriesObserver(d,O,f)),[R,Q,v]=E.getOptimisticResult(O,f.combine);c.useEffect(()=>{E.setQueries(O,f)},[O,f,E]);const C=!p&&h;c.useSyncExternalStore(c.useCallback(e=>C?E.subscribe(o.notifyManager.batchCalls(e)):o.noop,[E,C]),()=>E.getCurrentResult(),()=>E.getCurrentResult());const w=R.some((e,t)=>(0,n.shouldSuspend)(O[t],e))?R.flatMap((e,t)=>{const s=O[t];if(s&&(0,n.shouldSuspend)(s,e)){const e=new o.QueryObserver(d,s);return(0,n.fetchOptimistic)(s,e,b)}return[]}):[];if(w.length>0)throw Promise.all(w);const _=R.find((e,t)=>{const s=O[t];return s&&(0,u.getHasError)({result:e,errorResetBoundary:b,throwOnError:s.throwOnError,query:d.getQueryCache().get(s.queryHash),suspense:s.suspense})});if(_)throw _.error;return Q(v())}},1422,[1393,1420,1421,1423,1424,1395,12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"ensurePreventErrorBoundaryRetry",{enumerable:!0,get:function(){return n}}),Object.defineProperty(_e,"getHasError",{enumerable:!0,get:function(){return u}}),Object.defineProperty(_e,"useClearResetErrorBoundary",{enumerable:!0,get:function(){return o}});var e=r(_d[0]),t=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var o=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,o.get?o:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[1]));const n=(t,n,o)=>{const u="error"===o?.state.status&&"function"==typeof t.throwOnError?(0,e.shouldThrowError)(t.throwOnError,[o.state.error,o]):t.throwOnError;(t.suspense||u)&&(n.isReset()||(t.retryOnMount=!1))},o=e=>{t.useEffect(()=>{e.clearReset()},[e])},u=({result:t,errorResetBoundary:n,throwOnError:o,query:u,suspense:s})=>t.isError&&!n.isReset()&&!t.isFetching&&u&&(s&&void 0===t.data||(0,e.shouldThrowError)(o,[t.error,u]))},1423,[1395,12]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"defaultThrowOnError",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"ensureSuspenseTimers",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"fetchOptimistic",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"shouldSuspend",{enumerable:!0,get:function(){return c}});const t=(t,n)=>void 0===n.state.data,n=t=>{if(t.suspense){const n=1e3,c=t=>"static"===t?t:Math.max(t??n,n),s=t.staleTime;t.staleTime="function"==typeof s?(...t)=>c(s(...t)):c(s),"number"==typeof t.gcTime&&(t.gcTime=Math.max(t.gcTime,n))}},c=(t,n)=>t?.suspense&&n.isPending,s=(t,n,c)=>n.fetchOptimistic(t).catch(()=>{c.clearReset()})},1424,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useQuery",{enumerable:!0,get:function(){return n}});var u=r(d[0]),t=r(d[1]);function n(n,s){return(0,u.useBaseQuery)(n,t.QueryObserver,s)}},1425,[1426,1395]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useBaseQuery",{enumerable:!0,get:function(){return l}});var e=r(_d[0]),t=r(_d[1]),s=r(_d[2]),u=r(_d[3]),n=r(_d[4]),o=r(_d[5]),c=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(s){if('default'!==s){var u=Object.getOwnPropertyDescriptor(e,s);Object.defineProperty(t,s,u.get?u:{enumerable:!0,get:function(){return e[s]}})}}),t.default=e,t})(r(_d[6]));function l(l,f,y){const d=(0,t.useIsRestoring)(),p=(0,s.useQueryErrorResetBoundary)(),b=(0,e.useQueryClient)(y),O=b.defaultQueryOptions(l),R=b.getQueryCache().get(O.queryHash),h=!1!==l.subscribed;O._optimisticResults=d?"isRestoring":h?"optimistic":void 0,(0,n.ensureSuspenseTimers)(O),(0,u.ensurePreventErrorBoundaryRetry)(O,p,R),(0,u.useClearResetErrorBoundary)(p);const[E]=c.useState(()=>new f(b,O)),C=E.getOptimisticResult(O);c.useEffect(()=>{E.setOptions(O)},[O,E]);const _=!d&&h;if(c.useSyncExternalStore(c.useCallback(e=>{const t=_?E.subscribe(o.notifyManager.batchCalls(e)):o.noop;return E.updateResult(),t},[E,_]),()=>E.getCurrentResult(),()=>E.getCurrentResult()),(0,n.shouldSuspend)(O,C))throw(0,n.fetchOptimistic)(O,E,p);if((0,u.getHasError)({result:C,errorResetBoundary:p,throwOnError:O.throwOnError,query:R,suspense:O.suspense}))throw C.error;return O.notifyOnChangeProps?C:E.trackResult(C)}},1426,[1393,1420,1421,1423,1424,1395,12]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useSuspenseQuery",{enumerable:!0,get:function(){return o}});var u=r(d[0]),n=r(d[1]),t=r(d[2]);function o(o,s){return(0,n.useBaseQuery)({...o,enabled:!0,suspense:!0,throwOnError:u.defaultThrowOnError,placeholderData:void 0},t.QueryObserver,s)}},1427,[1424,1426,1395]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useSuspenseInfiniteQuery",{enumerable:!0,get:function(){return o}});var n=r(d[0]),t=r(d[1]),u=r(d[2]);function o(o,s){return(0,t.useBaseQuery)({...o,enabled:!0,suspense:!0,throwOnError:n.defaultThrowOnError,placeholderData:void 0},u.InfiniteQueryObserver,s)}},1428,[1424,1426,1395]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useSuspenseQueries",{enumerable:!0,get:function(){return t}});var u=r(d[0]),n=r(d[1]);function t(t,s){return(0,n.useQueries)({...t,queries:t.queries.map(n=>({...n,suspense:!0,throwOnError:u.defaultThrowOnError,enabled:!0,placeholderData:void 0}))},s)}r(d[2])},1429,[1424,1422,1395]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"usePrefetchQuery",{enumerable:!0,get:function(){return n}});var t=r(d[0]),u=r(d[1]);function n(n,c){const o=(0,t.useQueryClient)(c);o.getQueryState(n.queryKey)||o.query(n).catch(u.noop)}},1430,[1393,1395]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"usePrefetchInfiniteQuery",{enumerable:!0,get:function(){return u}});var t=r(d[0]),n=r(d[1]);function u(u,c){const o=(0,t.useQueryClient)(c);o.getQueryState(u.queryKey)||o.infiniteQuery(u).catch(n.noop)}},1431,[1393,1395]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t){return t}Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"queryOptions",{enumerable:!0,get:function(){return t}})},1432,[]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(n){return n}Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"infiniteQueryOptions",{enumerable:!0,get:function(){return n}})},1433,[]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useIsFetching",{enumerable:!0,get:function(){return u}});var e=r(_d[0]),t=r(_d[1]),n=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[2]));function u(u,c){const o=(0,e.useQueryClient)(c),s=o.getQueryCache();return n.useSyncExternalStore(n.useCallback(e=>s.subscribe(t.notifyManager.batchCalls(e)),[s]),()=>o.isFetching(u),()=>o.isFetching(u))}},1434,[1393,1395,12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useIsMutating",{enumerable:!0,get:function(){return u}}),Object.defineProperty(_e,"useMutationState",{enumerable:!0,get:function(){return l}});var e=r(_d[0]),t=r(_d[1]),n=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[2]));function u(t,n){return l({filters:{...t,status:"pending"}},(0,e.useQueryClient)(n)).length}function c(){let e;return(n,u)=>{let c,l=[];return()=>{const s=n.findAll(u.filters),o=s.flatMap(e=>[e,e.state]);return c&&o.length===l.length&&!o.some((e,t)=>!Object.is(e,l[t]))||(l=o,c=(0,t.replaceEqualDeep)(e,s.map(e=>u.select?u.select(e):e.state)),e=c),c}}}function l(u={},l){const s=(0,e.useQueryClient)(l).getMutationCache(),[o]=n.useState(()=>c()),f=o(s,u);return n.useSyncExternalStore(n.useCallback(e=>s.subscribe(t.notifyManager.batchCalls(e)),[s]),f,f)}},1435,[1393,1395,12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useMutation",{enumerable:!0,get:function(){return u}});var e=r(_d[0]),t=r(_d[1]),n=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[2]));function u(u,o){const s=(0,e.useQueryClient)(o),[c]=n.useState(()=>new t.MutationObserver(s,u));n.useEffect(()=>{c.setOptions(u)},[c,u]);const f=n.useSyncExternalStore(n.useCallback(e=>c.subscribe(t.notifyManager.batchCalls(e)),[c]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),l=n.useCallback((...e)=>{c.mutate(e[0],e[1]).catch(t.noop)},[c]);if(f.error&&(0,t.shouldThrowError)(c.options.throwOnError,[f.error]))throw f.error;return{...f,mutate:l,mutateAsync:f.mutate}}},1436,[1393,1395,12]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t){return t}Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"mutationOptions",{enumerable:!0,get:function(){return t}})},1437,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useInfiniteQuery",{enumerable:!0,get:function(){return u}});var n=r(d[0]),t=r(d[1]);function u(u,f){return(0,n.useBaseQuery)(u,t.InfiniteQueryObserver,f)}},1438,[1426,1395]);