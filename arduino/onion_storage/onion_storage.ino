#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <DHT.h>
#include<Adafruit_Sensor.h>
#include<DHT_U.h>

// WiFi credentials
const char* ssid = "Galaxy";
const char* password = "smaditya";

// Spring Boot endpoint
const char* serverURL = "http://192.168.56.1:8090/req/system/update";

// DHT22 setup
#define DHTPIN 5        // GPIO pin for DHT22
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);

// Sensor pins (adjust these to your wiring)
#define VIBRATION_PIN 25
#define LIGHT_PIN 33
#define AMMONIA_PIN 26
#define CO2_PIN 27
  // example battery measurement pin


#define CONTROL_FAN 19 // 2
#define COOL_STATE 21 // 3
#define HOT_STATE 22 // 4

void setup() {
  Serial.begin(115200);
  dht.begin();
  pinMode(CONTROL_FAN,OUTPUT);
  pinMode(COOL_STATE,OUTPUT);
  pinMode(HOT_STATE,OUTPUT);
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println(" Connected!");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    // === Read sensor values ===
    float voltage = 11.6;  // example scaling
    float current = 4.3;          // scale per sensor
    int vibration = digitalRead(VIBRATION_PIN);              // normalized
    int light = digitalRead(LIGHT_PIN);                            // scale to 0-255
    float ammonia = digitalRead(AMMONIA_PIN);          // ppm estimate
    int co2 = digitalRead(CO2_PIN);                 // ppm estimate
    int battery = 95;       // %
    float temp = dht.readTemperature();
    float humidity = dht.readHumidity();
    float power = voltage * current;
    float energy = power * 0.05;  // dummy calc (per loop interval)


    Serial.println("=== Sensor Readings ===");
Serial.print("Voltage: "); Serial.print(voltage); Serial.println(" V");
Serial.print("Current: "); Serial.print(current); Serial.println(" A");
Serial.print("Power: "); Serial.print(power); Serial.println(" W");
Serial.print("Energy: "); Serial.print(energy); Serial.println(" Wh");
Serial.print("Battery: "); Serial.print(battery); Serial.println(" %");
Serial.print("Temperature: "); Serial.print(temp); Serial.println(" °C");
Serial.print("Humidity: "); Serial.print(humidity); Serial.println(" %");
Serial.print("Vibration: "); Serial.println(vibration);
Serial.print("Light: "); Serial.println(light);
Serial.print("Ammonia: "); Serial.println(ammonia);
Serial.print("CO2: "); Serial.println(co2);
Serial.println("=======================");


    if(temp >=26 && temp <= 28){
      digitalWrite(COOL_STATE, LOW);  // Sets the pin to 3.3V (ON)
      digitalWrite(HOT_STATE, LOW);  // Sets the pin to 3.3V (ON)
      digitalWrite(CONTROL_FAN,LOW);
    }
    if(temp >= 29){
      digitalWrite(COOL_STATE, HIGH);  // Sets the pin to 3.3V (ON)
      digitalWrite(HOT_STATE, LOW);  // Sets the pin to 3.3V (ON)
      digitalWrite(CONTROL_FAN,HIGH);
    }
    if(temp <= 25){
      digitalWrite(COOL_STATE, LOW);  // Sets the pin to 3.3V (ON)
      digitalWrite(HOT_STATE, HIGH);
      digitalWrite(CONTROL_FAN,HIGH);
    }
    // === Build JSON ===
    StaticJsonDocument<512> jsonDoc;
    jsonDoc["productId"] = "og-admin";
    jsonDoc["voltage"] = voltage;
    jsonDoc["current"] = current;
    jsonDoc["power"] = power;
    jsonDoc["energy"] = energy;
    jsonDoc["battery"] = battery;
    jsonDoc["temperature"] = temp;
    jsonDoc["humidity"] = humidity;
    jsonDoc["vibration"] = vibration;
    jsonDoc["light"] = light;
    jsonDoc["ammonia"] = ammonia;
    jsonDoc["co2"] = co2;

    String requestBody;
    serializeJson(jsonDoc, requestBody);

    // === Send POST request ===
    HTTPClient http;
    http.begin(serverURL);
    http.addHeader("Content-Type", "application/json");

    int httpResponseCode = http.POST(requestBody);

    if (httpResponseCode > 0) {
      Serial.print("Response Code: ");
      Serial.println(httpResponseCode);
      String response = http.getString();
      Serial.println("Response: " + response);
    } else {
      Serial.print("Error code: ");
      Serial.println(httpResponseCode);
    }

    http.end();
  } else {
    Serial.println("WiFi Disconnected!");
  }

  delay(5000); // send every 5 seconds
}
