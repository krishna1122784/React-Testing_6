import { render, fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import "@testing-library/jest-dom";
import Login from "../components/Login";

test("validates login button click and success message", () => {
    // 1. Render the component
    render(<Login />);

    // 2. Find the button
    const loginButton = screen.getByText(/Login/i);

    // 3. Simulate the click
    fireEvent.click(loginButton);

    // 4. Assert that the success message is in the document
    const successMsg = screen.getByText(/Login button clicked successfully/i);
    expect(successMsg).toBeInTheDocument();
});