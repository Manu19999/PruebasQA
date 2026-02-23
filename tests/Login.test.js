const { Builder, By, until } = require("selenium-webdriver");
const { expect } = require("chai");

describe("Login Test", function () {

    this.timeout(30000);
    let driver;

    before(async function () {
        driver = await new Builder().forBrowser("firefox").build();
    });

    after(async function () {
        await driver.quit();
    });

    // 🔹 Función para ir a la página de login
    async function irALogin() {
        await driver.get("https://the-internet.herokuapp.com/login");
        await driver.wait(until.elementLocated(By.id("username")), 5000);
    }

    // 🔹 Función reutilizable de login
    async function login(usuario, password) {
        await driver.findElement(By.id("username")).clear();
        await driver.findElement(By.id("username")).sendKeys(usuario);
        await driver.findElement(By.id("password")).clear();
        await driver.findElement(By.id("password")).sendKeys(password);
        await driver.findElement(By.css(".radius")).click();
    }

    // 🔹 Función para obtener mensaje
    async function obtenerMensaje() {
        await driver.wait(until.elementLocated(By.id("flash")), 5000);
        return await driver.findElement(By.id("flash")).getText();
    }

    it("Login Test - Exitoso", async function () {

        await irALogin();
        await login("tomsmith", "SuperSecretPassword!");

        let mensaje = await obtenerMensaje();
        expect(mensaje.toLowerCase()).to.include("logged into a secure area");
    });

    it("Login Test - Usuario incorrecto", async function () {

        await irALogin();
        await login("usuarioIncorrecto", "SuperSecretPassword!");

        let mensaje = await obtenerMensaje();
        expect(mensaje.toLowerCase()).to.include("your username is invalid");
    });

    it("Login Test - Contraseña incorrecta", async function () {

        await irALogin();
        await login("tomsmith", "passwordIncorrecto");

        let mensaje = await obtenerMensaje();
        expect(mensaje.toLowerCase()).to.include("your password is invalid");
    });

});