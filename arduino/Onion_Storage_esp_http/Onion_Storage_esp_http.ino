#include <Arduino.h>
#include <WiFi.h>
#include <HTTPClient.h>
#include <Wire.h>
#include <SPI.h>
#include <DHT.h>

// -------------------- WIFI --------------------
#define WIFI_SSID      "Moto"
#define WIFI_PASSWORD  "Onion123"

// -------------------- FIREBASE --------------------
#define DATABASE_URL   "https://onion-storage-fb8e9-default-rtdb.firebaseio.com/"  
#define DATABASE_SECRET "2O5qjQhP5XcCxA1IK4geixsc5w9d4qvT3TNCCbZp"  

// -------------------- PINS --------------------
#define FAN_CONTROL_PIN 19
#define RELAY_CONTROL_PIN 18
#define MQ_4_PIN 32
#define MQ_135_PIN 35
#define VIBRATION_PIN 34
#define DHT_PIN 5
#define LDR_PIN 33

// -------------------- THRESHOLDS --------------------
#define TEMP_BELOW_THRESHOLD 25
#define TEMP_ABOVE_THRESHOLD 30
#define HUM_BELOW_THRESHOLD 65
#define HUM_ABOVE_THRESHOLD 70
#define MQ_4_THRESHOLD 1000
#define MQ_135_THRESHOLD 200

// -------------------- FLAGS --------------------
boolean isVibrated = false;
boolean isDayTime = false;
boolean isMQNotInThreshold = false;
boolean isDHTNotInThreshold = false;

// -------------------- VARIABLES --------------------
DHT my_dht(DHT_PIN, DHT22);
float temperature, humidity;
int mq4Value, mq135Value, ldrValue, vibrationValue;

void sendToFirebase() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    // Build JSON payload
    String jsonData = "{";
    jsonData += "\"temperature\":" + String(temperature, 2) + ",";
    jsonData += "\"humidity\":" + String(humidity, 2) + ",";
    jsonData += "\"mq4\":" + String(mq4Value) + ",";
    jsonData += "\"mq135\":" + String(mq135Value) + ",";
    jsonData += "\"vibration\":" + String(vibrationValue) + ",";
    jsonData += "\"ldr\":" + String(ldrValue);
    jsonData += "}";

    // Build full URL with auth
    String url = String(DATABASE_URL) + "/sensors.json?auth=" + DATABASE_SECRET;
    http.begin(url);
    http.addHeader("Content-Type", "application/json");

    int httpResponseCode = http.PUT(jsonData); // overwrite sensors node
    if (httpResponseCode > 0) {
      Serial.printf("Firebase response: %d\n", httpResponseCode);
    } else {
      Serial.printf("Error sending data: %s\n", http.errorToString(httpResponseCode).c_str());
    }
    http.end();
  } else {
    Serial.println("WiFi not connected!");
  }
}

void setup() {
  Serial.begin(115200);
  my_dht.begin();

  // Setup pins
  pinMode(FAN_CONTROL_PIN, OUTPUT);
  pinMode(RELAY_CONTROL_PIN, OUTPUT);
  pinMode(MQ_4_PIN, INPUT);
  pinMode(MQ_135_PIN, INPUT);
  pinMode(VIBRATION_PIN, INPUT);
  pinMode(LDR_PIN, INPUT);

  // Connect WiFi
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("Connecting to Wi-Fi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("Connected!");
}

void loop() {
  // -------------------- SENSOR READINGS --------------------
  humidity = my_dht.readHumidity();
  temperature = my_dht.readTemperature();
  mq4Value = analogRead(MQ_4_PIN);
  mq135Value = analogRead(MQ_135_PIN);
  vibrationValue = digitalRead(VIBRATION_PIN);
  ldrValue = digitalRead(LDR_PIN);

  // -------------------- PRINT --------------------
  Serial.printf("Temp: %.2f °C, Hum: %.2f %%\n", temperature, humidity);
  Serial.printf("MQ-4: %d | MQ-135: %d\n", mq4Value, mq135Value);
  Serial.printf("Vibration: %d | LDR: %d\n", vibrationValue, ldrValue);

  // -------------------- SEND TO FIREBASE (HTTP) --------------------
  sendToFirebase();

  Serial.println("-----------------------------");
  delay(5000); // update every 5 sec
}
