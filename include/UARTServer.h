#pragma once
#include <Arduino.h>
#include <AsyncWebSocket.h>
#include "UARTHandler.h"

class UARTServer
{
public:
    UARTServer(UARTHandler &uartHandler, AsyncWebSocket &ws);

    void begin(bool startTask = true);
    void stop();

    void loop();

private:
    UARTHandler &uart;
    AsyncWebSocket &wsUart;
    SensorData myData;

    void onWsEvent(AsyncWebSocket *server, AsyncWebSocketClient *client,
                   AwsEventType type, void *arg, uint8_t *data, size_t len);
};
