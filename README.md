# Soo Router

React Router의 Declarative 모드를 직접 구현해보는 학습용 SPA Router 프로젝트입니다.

`react-router` 또는 `react-router-dom` 라이브러리를 사용하지 않고, 브라우저의 History API와 React Context를 활용해 간단한 라우터를 직접 만들었습니다.

## 프로젝트 목표

이 프로젝트의 목표는 React Router를 단순히 사용하는 것을 넘어서, 내부 동작 원리를 직접 구현하며 이해하는 것입니다.

주요 학습 목표는 다음과 같습니다.

- SPA에서 페이지 이동이 동작하는 방식 이해
- `window.history.pushState`를 이용한 주소 변경
- `popstate` 이벤트를 이용한 뒤로가기/앞으로가기 감지
- React Context를 이용한 현재 경로 전역 관리
- `<Router>`, `<Routes>`, `<Route>`, `<Link>` 직접 구현
- `useNavigate`, `useParams` 커스텀 훅 구현
- `/users/:userId` 같은 동적 라우팅 처리
- `*` 경로를 이용한 404 페이지 처리

## 기술 스택

- React
- TypeScript
- Vite
- CSS Modules

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 아래 주소로 접속합니다.

```bash
http://localhost:5173
```

## 주요 기능

### 1. Router

`Router`는 현재 브라우저 경로를 React state로 관리합니다.

```tsx
const [path, setPath] = useState(window.location.pathname);
```

그리고 `navigate` 함수를 Context로 내려줍니다.

```tsx
const navigate = (to: string) => {
  window.history.pushState(null, "", to);
  setPath(window.location.pathname);
};
```

이를 통해 하위 컴포넌트에서는 현재 경로와 페이지 이동 함수를 사용할 수 있습니다.

### 2. Link

`Link`는 `<a>` 태그를 기반으로 동작합니다.

```tsx
<a href={to} onClick={handleClick}>
  {children}
</a>
```

일반적인 `<a>` 태그는 클릭 시 브라우저가 새로운 페이지를 요청하며 새로고침이 발생합니다.

하지만 SPA에서는 새로고침 없이 화면만 변경해야 하므로, 기본 동작을 막고 직접 만든 `navigate` 함수를 실행합니다.

```tsx
const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  navigate(to);
};
```

### 3. Routes

`Routes`는 현재 경로와 일치하는 `Route`를 찾아 해당 element만 렌더링합니다.

```tsx
<Routes>
  <Route path="/" element={<MainPage />} />
  <Route path="/test" element={<TestPage />} />
  <Route path="/users/:userId" element={<UserPage />} />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

현재 브라우저 경로가 `/test`라면 아래 Route가 선택됩니다.

```tsx
<Route path="/test" element={<TestPage />} />
```

그리고 `TestPage`가 화면에 렌더링됩니다.

### 4. Route

`Route`는 직접 화면을 렌더링하지 않습니다.

```tsx
export function Route(_: RouteProps) {
  return null;
}
```

`Route`는 `Routes`에게 다음 정보를 전달하는 역할만 합니다.

- 어떤 경로인지
- 어떤 컴포넌트를 보여줄지

예를 들어 아래 코드는 `/test` 경로에서 `TestPage`를 보여주겠다는 의미입니다.

```tsx
<Route path="/test" element={<TestPage />} />
```

### 5. useNavigate

`useNavigate`는 코드로 페이지를 이동할 수 있게 해주는 커스텀 훅입니다.

```tsx
const navigate = useNavigate();

<button onClick={() => navigate("/test")}>Test 페이지로 이동</button>;
```

내부적으로는 `RouterContext`에서 `navigate` 함수를 꺼내 반환합니다.

### 6. useParams

`useParams`는 동적 라우팅에서 URL 파라미터를 가져오는 커스텀 훅입니다.

예를 들어 라우트가 다음과 같을 때:

```tsx
<Route path="/users/:userId" element={<UserPage />} />
```

브라우저 주소가 `/users/1`이면 `userId` 값은 `"1"`이 됩니다.

```tsx
const { userId } = useParams<UserParams>();
```

## 라우트 경로 관리

경로 문자열은 여러 곳에서 사용될 수 있기 때문에 상수로 관리했습니다.

```ts
export const ROUTE_PATH = {
  MAIN: "/",
  TEST: "/test",
  USER_DETAIL: "/users/:userId",
  UNKNOWN: "/unknown",
  NOT_FOUND: "*",
} as const;

export const ROUTE_LINK = {
  USER_DETAIL: (userId: string) => `/users/${userId}`,
} as const;
```

`USER_DETAIL`은 두 가지 형태로 나누어 관리했습니다.

```ts
USER_DETAIL: "/users/:userId";
```

이 값은 라우터가 경로를 매칭할 때 사용합니다.

```ts
ROUTE_LINK.USER_DETAIL("1");
```

이 값은 실제 이동할 URL을 만들 때 사용합니다.

## 폴더 구조

```txt
src/
  components/
    TheHeader.tsx
    TheHeader.module.css

  constants/
    index.ts

  pages/
    MainPage.tsx
    TestPage.tsx
    UserPage.tsx
    NotFoundPage.tsx
    Page.module.css

  sooRouter/
    component/
      Link.tsx
      Route.tsx
      Routes.tsx

    context/
      ParamsContext.ts
      RouterContext.ts

    hook/
      useNavigate.ts
      useParams.ts
      useRouterContext.ts

    provider/
      Router.tsx

    utils/
      index.ts
      matchPath.ts

    index.ts
    types.ts

  App.tsx
  main.tsx
  index.css
```

## 구현한 Router API

현재 구현한 API는 다음과 같습니다.

```tsx
<Router>
  <TheHeader />

  <Routes>
    <Route path="/" element={<MainPage />} />
    <Route path="/test" element={<TestPage />} />
    <Route path="/users/:userId" element={<UserPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
</Router>
```

### Link

```tsx
<Link to="/test" className={styles.navLink} activeClassName={styles.active}>
  Test
</Link>
```

### useNavigate

```tsx
const navigate = useNavigate();

navigate("/test");
```

### useParams

```tsx
interface UserParams {
  userId: string;
}

const { userId } = useParams<UserParams>();
```

## 동작 확인

아래 경로에서 라우터가 정상적으로 동작하는지 확인할 수 있습니다.

| 경로       | 렌더링 페이지 |
| ---------- | ------------- |
| `/`        | MainPage      |
| `/test`    | TestPage      |
| `/users/1` | UserPage      |
| `/unknown` | NotFoundPage  |

확인한 동작은 다음과 같습니다.

- 링크 클릭 시 새로고침 없이 페이지 이동
- 주소창의 path 변경
- 현재 경로에 맞는 페이지 렌더링
- 브라우저 뒤로가기/앞으로가기 동작
- 동적 라우팅 params 추출
- 존재하지 않는 경로에서 404 페이지 렌더링

## 핵심 구현 흐름

```txt
Link 클릭
→ e.preventDefault()로 기본 페이지 이동 방지
→ navigate(to) 실행
→ window.history.pushState로 주소 변경
→ Router의 path state 변경
→ Routes가 현재 path와 일치하는 Route 탐색
→ 일치하는 Route의 element 렌더링
```

## 학습한 내용

이 프로젝트를 통해 React Router의 기본 동작을 직접 구현하며 다음 내용을 학습했습니다.

- SPA 라우팅의 기본 원리
- History API의 역할
- Context를 이용한 전역 라우팅 상태 관리
- JSX element와 ReactElement의 개념
- children을 순회하며 Route 목록을 찾는 방식
- 동적 라우팅에서 params를 추출하는 방식
- Link와 a 태그, href, preventDefault의 관계
- React Router의 Declarative 모드 구조

## 현재 구현 범위

현재는 React Router의 Declarative 모드 중 핵심 기능만 구현했습니다.

구현된 기능:

- `<Router>`
- `<Routes>`
- `<Route>`
- `<Link>`
- `useNavigate`
- `useParams`
- 동적 라우팅
- 404 라우팅
- 뒤로가기/앞으로가기 대응

아직 구현하지 않은 기능:

- 중첩 라우팅
- index route
- search params
- replace navigation
- route guard
- lazy loading
- Data Router의 loader/action
- Framework 모드의 파일 기반 라우팅

## 앞으로 개선할 점

추후에는 다음 기능을 추가해볼 수 있습니다.

- `replace` 옵션 추가
- `useLocation` 훅 구현
- `useSearchParams` 훅 구현
- 중첩 라우팅 지원
- Data Router 모드 구현
- `loader`, `useLoaderData` 구현
- Framework 모드 구조 학습 및 비교

## 프로젝트 의의

React Router는 실무에서 자주 사용하는 라이브러리입니다.

하지만 단순히 사용하는 것만으로는 내부 동작을 이해하기 어렵기 때문에, 이 프로젝트에서는 최소한의 기능을 직접 구현해보며 라우터의 핵심 원리를 학습했습니다.

이 프로젝트는 완성도 높은 라우터 라이브러리를 만드는 것이 목적이 아니라, SPA 라우팅이 어떤 방식으로 동작하는지 이해하는 것을 목적으로 합니다.
