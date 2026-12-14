const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const vm = require("node:vm");

const script = fs.readFileSync("assets/js/portfolio-nav.js", "utf8");

function createElement(classes = [], attributes = {}, children = []) {
  const classNames = new Set(classes);
  const listeners = {};

  return {
    attributes: { ...attributes },
    children,
    listeners,
    classList: {
      contains: (name) => classNames.has(name),
      add: (name) => classNames.add(name),
      remove: (name) => classNames.delete(name),
      toggle(name, force) {
        const shouldAdd = force === undefined ? !classNames.has(name) : force;
        if (shouldAdd) classNames.add(name);
        else classNames.delete(name);
        return shouldAdd;
      },
    },
    addEventListener(name, handler) {
      (listeners[name] ??= []).push(handler);
    },
    contains(target) {
      return children.includes(target);
    },
    focus() {
      this.focused = true;
    },
    getAttribute(name) {
      return this.attributes[name];
    },
    querySelectorAll(selector) {
      return selector === "a" ? children : [];
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
  };
}

function createNavigation() {
  const documentListeners = {};
  const link = createElement();
  const panel = createElement(["collapse"], {}, [link]);
  const toggle = createElement(["collapsed"], {
    "aria-controls": "navbarNav",
    "aria-expanded": "false",
  });
  const document = {
    addEventListener(name, handler) {
      (documentListeners[name] ??= []).push(handler);
    },
    getElementById() {
      return panel;
    },
    querySelectorAll() {
      return [toggle];
    },
  };

  vm.runInNewContext(script, { document });
  documentListeners.DOMContentLoaded[0]();

  return { documentListeners, link, panel, toggle };
}

test("mobile menu toggle updates visibility and accessibility state", () => {
  const { panel, toggle } = createNavigation();

  toggle.listeners.click[0]();
  assert.equal(panel.classList.contains("show"), true);
  assert.equal(toggle.classList.contains("collapsed"), false);
  assert.equal(toggle.getAttribute("aria-expanded"), "true");

  toggle.listeners.click[0]();
  assert.equal(panel.classList.contains("show"), false);
  assert.equal(toggle.classList.contains("collapsed"), true);
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
});

test("mobile menu closes after navigation, outside click, or Escape", () => {
  const { documentListeners, link, panel, toggle } = createNavigation();
  const openMenu = () => toggle.listeners.click[0]();
  const isOpen = () => panel.classList.contains("show");

  openMenu();
  link.listeners.click[0]();
  assert.equal(isOpen(), false);

  openMenu();
  documentListeners.click[0]({ target: {} });
  assert.equal(isOpen(), false);

  openMenu();
  documentListeners.keydown[0]({ key: "Escape" });
  assert.equal(isOpen(), false);
  assert.equal(toggle.focused, true);
});
