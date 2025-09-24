#include <Arduino.h>
#include <ESPAsyncWebServer.h>
#include <DNSServer.h>
#include <LittleFS.h>
#include "UARTHandler.h"
#include "UARTServer.h"

const char *ssid = "LolKek";
UARTHandler uart(Serial1, 115200);
AsyncWebServer server(80);
AsyncWebSocket wsUart("/api/data");
IPAddress apIP(192, 168, 4, 1);
IPAddress netMsk(255, 255, 255, 0);
DNSServer dnsServer;
UARTServer uartServer(uart, wsUart);

void setupWifi()
{
    WiFi.softAPConfig(apIP, apIP, netMsk);
    WiFi.softAP(ssid);
    Serial.println("Точка доступа запущена:");
    Serial.println(WiFi.softAPIP());
}
void setupDNS()
{
    dnsServer.start(53, "*", apIP); // Все запросы → IP ESP32
    Serial.println("DNS сервер запущен (все запросы → ESP32)");
}

void setupWebServer()
{
    // server.on("/", HTTP_GET, [](AsyncWebServerRequest *request)
    //           { request->send(LittleFS, "/index.html", "text/html"); });

    server.addHandler(&wsUart);
    server.serveStatic("/", LittleFS, "/").setDefaultFile("index.html");
    server.begin();
    Serial.println("Веб сервер запущен");
}

void setup()
{
    Serial.begin(115200);
    // Serial1.begin(115200, SERIAL_8N1);

    delay(1000);
    Serial.printf("Flash real size: %u\n", ESP.getFlashChipRealSize());
    Serial.printf("Flash IDE size : %u\n", ESP.getFlashChipSize());

    if (!LittleFS.begin())
    {
        Serial.println("Ошибка монтирования LittleFS");
    }

    uartServer.begin();
    setupWifi();
    setupDNS();
    setupWebServer();

    Dir dir = LittleFS.openDir("/");
    while (dir.next())
    {
        Serial.print("FILE: ");
        Serial.print(dir.fileName());
        Serial.print("  SIZE: ");
        Serial.println(dir.fileSize());
    }
}

void loop()
{
    dnsServer.processNextRequest();
    uartServer.loop();
}
