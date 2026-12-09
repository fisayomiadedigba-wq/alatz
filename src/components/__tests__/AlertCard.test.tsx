import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AlertCard } from "../AlertCard";
import type { AlertItem } from "../../types/alert";

describe("AlertCard", () => {
  const mockAlert: AlertItem = {
    id: "test-001",
    tab: "RADAR",
    category: "TRAFFIC",
    title: "Test Traffic Alert",
    summary: "This is a test traffic alert",
    zone: "Ikeja",
    landmark: "Test Location",
    coordinates: { lat: 6.5, lng: 3.4 },
    sourceName: "Test Source",
    isVerified: true,
    isPinned: false,
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    feedback: { stillHappeningCount: 10, clearedCount: 2, flagCount: 0 },
  };

  it("renders alert card with correct information", () => {
    render(
      <AlertCard
        alert={mockAlert}
        saved={false}
        onSave={() => {}}
        onOpen={() => {}}
        counts={mockAlert.feedback}
        onVote={() => {}}
      />
    );

    expect(screen.getByText("Test Traffic Alert")).toBeInTheDocument();
    expect(screen.getByText("This is a test traffic alert")).toBeInTheDocument();
    expect(screen.getByText("Test Location")).toBeInTheDocument();
    expect(screen.getByText("Test Source")).toBeInTheDocument();
    expect(screen.getByText("Verified")).toBeInTheDocument();
  });

  it("calls onOpen when card main is clicked", () => {
    const onOpen = vi.fn();
    render(
      <AlertCard
        alert={mockAlert}
        saved={false}
        onSave={() => {}}
        onOpen={onOpen}
        counts={mockAlert.feedback}
        onVote={() => {}}
      />
    );

    fireEvent.click(screen.getByText("Test Traffic Alert"));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it("calls onSave when save button is clicked", () => {
    const onSave = vi.fn();
    render(
      <AlertCard
        alert={mockAlert}
        saved={false}
        onSave={onSave}
        onOpen={() => {}}
        counts={mockAlert.feedback}
        onVote={() => {}}
      />
    );

    const saveButton = screen.getByLabelText("Save alert");
    fireEvent.click(saveButton);
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it("displays saved state when saved prop is true", () => {
    render(
      <AlertCard
        alert={mockAlert}
        saved={true}
        onSave={() => {}}
        onOpen={() => {}}
        counts={mockAlert.feedback}
        onVote={() => {}}
      />
    );

    const saveButton = screen.getByLabelText("Remove bookmark");
    expect(saveButton).toBeInTheDocument();
  });

  it("shows feedback actions for RADAR alerts", () => {
    render(
      <AlertCard
        alert={mockAlert}
        saved={false}
        onSave={() => {}}
        onOpen={() => {}}
        counts={mockAlert.feedback}
        onVote={() => {}}
      />
    );

    expect(screen.getByText(/Still happening/)).toBeInTheDocument();
    expect(screen.getByText(/Cleared/)).toBeInTheDocument();
  });
});
