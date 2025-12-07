// Базовый класс для всех электроприборов
class ElectricalDevice {
  constructor(name, power) {
    this.name = name;
    this.power = power;
    this.isPlugged = false;
  }

  turnOn() {
    this.isPlugged = true;
    console.log(`${this.name} включён в розетку.`);
  }

  turnOff() {
    this.isPlugged = false;
    console.log(`${this.name} отключён от розетки.`);
  }

  getPowerUsage() {
    return this.isPlugged ? this.power : 0;
  }
}

// Класс для настольной лампы
class DeskLamp extends ElectricalDevice {
  constructor(name, power, colorTemp = "neutral") {
    super(name, power);
    this.colorTemp = colorTemp;
    this.isLightOn = false;
  }

  turnOnLight() {
    if (this.isPlugged) {
      this.isLightOn = true;
      console.log(`${this.name}: свет включён, цвет — ${this.colorTemp}.`);
    } else {
      console.log(`${this.name} не в розетке. Невозможно включить свет.`);
    }
  }

  turnOffLight() {
    this.isLightOn = false;
    console.log(`${this.name}: свет выключен.`);
  }

  // Переопределяем расчёт мощности — свет может быть выключен, даже если прибор в розетке
  getPowerUsage() {
    return this.isPlugged && this.isLightOn ? this.power : 0;
  }
}

// Класс для компьютера
class Computer extends ElectricalDevice {
  constructor(name, power, type = "desktop") {
    super(name, power);
    this.type = type;
    this.isBooted = false;
  }

  boot() {
    if (this.isPlugged) {
      if (!this.isBooted) {
        this.isBooted = true;
        console.log(`${this.name}: система загружена.`);
      } else {
        console.log(`${this.name}: уже работает.`);
      }
    } else {
      console.log(
        `${this.name} не подключён к розетке. Невозможно загрузиться.`
      );
    }
  }

  shutdown() {
    if (this.isBooted) {
      this.isBooted = false;
      console.log(`${this.name}: выключается...`);
    } else {
      console.log(`${this.name}: уже выключен.`);
    }
  }

  getPowerUsage() {
    return this.isPlugged && this.isBooted ? this.power : 0;
  }
}

// Создаём экземпляры
const tableLamp = new DeskLamp("Xiaomi LED Лампа", 15, "warm");
const gamingPC = new Computer("Игровой ПК", 650, "desktop");

// Включаем и используем
tableLamp.turnOn();
tableLamp.turnOnLight();

gamingPC.turnOn();
gamingPC.boot();

//  Считаем общее энергопотребление
const totalPower = tableLamp.getPowerUsage() + gamingPC.getPowerUsage();
console.log(`\n⚡ Общее энергопотребление: ${totalPower} Вт`);

//  Завершение работы
gamingPC.shutdown();
tableLamp.turnOffLight();
tableLamp.turnOff();
