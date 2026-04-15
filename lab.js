
//srp
class Report {
    constructor(data) {
        this.data = data;
    }

    generateReport() {
        // logic to generate report
    }
}
class SaveToPdf {
    saveToPDF() {
        // logic to export report to PDF
    }
}

///ocp

class Shape {
    draw() {
        console.log("-------");
    }
}


class Circle extends Shape {
    draw() {
        console.log("Drawing a Circle");
    }
}

class Square extends Shape {
    draw() {
        console.log("Drawing a Square");
    }
}

class ShapeDrawer {
    draw(shape) {
        shape.draw();
    }
}

/////lsp

class Vehicle {
    move() {

    }

}
class VehicleNotHaveEngine extends Vehicle {

}
class VehicleHaveEngine extends Vehicle {
    startEngine() {
        console.log("Engine started");
    }
}

class Bicycle extends VehicleNotHaveEngine { }

const bike = new Bicycle();


/////isp
class Printer {
    print() { }
}
class Scan {
    scan() { }
}
class Fax {
    fax() { }
}

class BasicPrinter extends Printer {
    print() { console.log("this printer") }
}

////////dip

class Logger {
  log(msg) {
    throw new Error("Method must be implemented");
  }
}


class FileLogger extends Logger {
  log(msg) {
    console.log("Log to file: " + msg);
  }
}

class ConsoleLogger extends Logger {
  log(msg) {
    console.log("Console: " + msg);
  }
}


class App {
  constructor(logger) {
    this.logger = logger;
  }

  run() {
    this.logger.log("Running...");
  }
}

///////////////
class Config {
  constructor() {
    if (Config.instance) {
      return Config.instance;
    }
    this.settings = {
      apiUrl: "https://api.example.com",
    };

    Config.instance = this;
  }

  static getInstance() {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }
}

const config1 = Config.getInstance();
const config2 = Config.getInstance();

console.log(config1 === config2); // true

/////////////////
class Notification {
  send(message) {
    throw new Error("error");
  }
}

class EmailNotification extends Notification {
  send(message) {
    console.log("Email:", message);
  }
}

class SMSNotification extends Notification {
  send(message) {
    console.log("SMS:", message);
  }
}

class PushNotification extends Notification {
  send(message) {
    console.log("Push:", message);
  }
}

class NotificationFactory {
  static create(type) {
    switch (type.toLowerCase()) {
      case "email":
        return new EmailNotification();
      case "sms":
        return new SMSNotification();
      case "push":
        return new PushNotification();
      default:
        throw new Error("Invalid notification type");
    }
  }
}

const notification = NotificationFactory.create("email");
notification.send("Hello!");
//////////////////////


class HTMLBuilder {
  constructor() {
    this.title = "";
    this.image = "";
    this.description = "";
  }

  setTitle(title) {
    this.title = title;
    return this;
  }

  setImage(image) {
    this.image = image;
    return this;
  }

  setDescription(description) {
    this.description = description;
    return this;
  }

  build() {
    return `
      <div class="card">
        ${this.image ? `<img src="${this.image}" alt="card image" />` : ""}
        <h2>${this.title}</h2>
        <p>${this.description}</p>
      </div>
    `;
  }
}

const card = new HTMLBuilder()
  .setTitle("My Card")
  .setImage("url.jpg")
  .setDescription("This is a card.")
  .build();

console.log(card);

