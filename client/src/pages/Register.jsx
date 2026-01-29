import { Form, Button, Input } from "antd";
import { Link } from "react-router-dom";

const Register = ()=>{
    return (
    <header className="App-header">
      <main className="mw-500 text-center px-3">
        <section>
          <h1>Login to bookmyshow</h1>
        </section>
        <section>
          <Form layout="vertical">
            <Form.Item
              label="Name"
              name="name"
              htmlFor="name"
              rules={[{ required: true, message: "name is required" }]}
            >
              <Input type="email" placeholder="Enter your email" />
            </Form.Item>
            <Form.Item
              label="Email"
              name="email"
              htmlFor="email"
              rules={[{ required: true, message: "email is required" }]}
            >
              <Input type="email" placeholder="Enter your email" />
            </Form.Item>
            <Form.Item
              label="Password"
              name="password"
              htmlFor="password"
              rules={[{ required: true, message: "Password is required" }]}
            >
              <Input type="password" placeholder="Enter your password" />
            </Form.Item>
            <Form.Item>
              <Button
                type="primary"
                block
                htmlType="submit"
                style={{ fontSize: "1rem", fontWeight: "600" }}
              >
                Register
              </Button>
            </Form.Item>
          </Form>
        </section>
        <section>
          <p>
            Already a user?<Link to="/login">Login Here</Link>
          </p>
        </section>
      </main>
    </header>
  );
};

export default Register;