import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { VXArchiveGallery } from "@/components/VXArchiveGallery";
describe("VX photo archive",()=>{
 it("shows curated images and expands the collection",()=>{
  render(<VXArchiveGallery/>);
  expect(screen.getByText("6 of 26 photographs")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Show more photographs"}));
  expect(screen.getByText("12 of 26 photographs")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Connections"}));
  expect(screen.getByText("2 of 2 photographs")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"View Connections at VX"}));
  const dialog=screen.getByRole("dialog");
  expect(within(dialog).getByRole("heading",{name:"Connections at VX"})).toBeTruthy();
  fireEvent.click(within(dialog).getByRole("button",{name:"Next photograph"}));
  expect(within(dialog).getByText("2 / 2")).toBeTruthy();
  expect(within(dialog).getByRole("heading",{name:"A handshake"})).toBeTruthy();
  fireEvent.click(within(dialog).getByRole("button",{name:"Next photograph"}));
  expect(within(dialog).getByText("1 / 2")).toBeTruthy();
 });
 it("offers the original photograph whenever a backdrop has been changed",()=>{
  render(<VXArchiveGallery/>);
  fireEvent.click(screen.getByRole("button",{name:"View Dr. Sunday Ekpo: plans for innovation"}));
  const dialog=screen.getByRole("dialog");
  expect(within(dialog).getByRole("img").getAttribute("src")).toContain("/vx-editions/");
  fireEvent.click(within(dialog).getByRole("button",{name:"View original photograph"}));
  expect(within(dialog).getByRole("img").getAttribute("src")).toContain("/__l5e/");
  fireEvent.click(within(dialog).getByRole("button",{name:"View branded photograph"}));
  expect(within(dialog).getByRole("img").getAttribute("src")).toContain("/vx-editions/");
 });
});
