import React from 'react'

const emailRegex = /^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function Ex04() {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [nameError, setNameError] = React.useState("");
    const [emailError, setEmailError] = React.useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        if (name === "name") {
            setName(value);
            if (value.trim() === "") {
                setNameError("Trường này là bắt buộc");
            } else {
                setNameError("");
            }
        }

        if (name === "email") {
            setEmail(value);    
            if (value.trim() === "") {
                setEmailError("Trường này là bắt buộc");
            } else if (!emailRegex.test(value)) {
                setEmailError("Email không hợp lệ");
            } else {
                setEmailError("");
            }
        }
    };
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (name.trim() === "") {
            setNameError("Trường này là bắt buộc");
        }

        if (email.trim() === "") {
            setEmailError("Trường này là bắt buộc");
        } else if (!emailRegex.test(email)) {
            setEmailError("Email không hợp lệ");
        }

        if (nameError || emailError) {
            return;
        }
        alert("Đăng ký thành công")

    }
    const disabled = !name.trim() || !email.trim() || !!nameError || !!emailError;

    return (
        <div>
            <h2>Đăng ký thông tin</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Họ và tên:</label>
                <input type="text" id="name" name="name" placeholder='Nhập họ tên...' value={name} onChange={handleChange} />
                <br />
                {nameError && <p style={{ color: 'red' }}>{nameError}</p>}

                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" placeholder='example@gmail.com' value={email} onChange={handleChange} />
                <br />
                {emailError && <p style={{ color: 'red' }}>{emailError}</p>}

                <br />
                <button type="submit" disabled={disabled}>Gửi</button>
            </form>
        </div>
    )
}

export default Ex04
