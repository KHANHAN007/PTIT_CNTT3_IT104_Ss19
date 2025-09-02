import React from 'react'
type state = {
    loading: boolean;
    success: boolean;
    error: string | null;
}
type Action =
    | { type: "loading" }
    | { type: "success" }
    | { type: "error"; payload: string }

const reducer = (state: { loading: boolean; error: string | null }, action: Action) => {
    switch (action.type) {
        case "loading":
            return { loading: true, success: false, error: null };
        case "success":
            return { loading: false, success: true, error: null };
        case "error":
            return { loading: false, success: false, error: action.payload };
    }
}
function Ex08() {
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [state, dispatch] = React.useReducer(reducer, {
        loading: false,
        success: false,
        error: null
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: "loading" });
        setTimeout(() => {
            if (username === "admin" && password === "123456") {
                dispatch({ type: "success" });
            } else {
                dispatch({ type: "error", payload: "Tên đăng nhập hoặc mật khẩu không đúng" });
            }
        }, 1000);
    }

    return (
        <div>
            <h2>Đăng Nhập</h2>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="" >
                    <input type="text" name="name" id="" placeholder="Nhập tên..." onChange={(e) => setUsername(e.target.value)} />
                </label><br />
                <label htmlFor="">
                    <input type="password" name="password" id="" placeholder="Nhập mật khẩu..." onChange={(e) => setPassword(e.target.value)} />
                </label><br />
                <button type="submit" disabled={state.loading}>
                    {state.loading ? "Đang đăng nhập" : "Đăng nhập"}</button>

            </form>
            {state.error && <p style={{ color: "red" }}>{state.error}</p>}
            {state.success && <p style={{ color: "green" }}>Đăng nhập thành công!</p>}
        </div>
    )
}

export default Ex08
