#include "UARTServer.h"
#include "utils.h"

UARTServer::UARTServer(UARTHandler &uartHandler, AsyncWebSocket &ws)
    : uart(uartHandler), wsUart(ws) {}

void UARTServer::begin(bool startTask)
{
}

String rxBuffer = "";
void UARTServer::loop()
{
  String().substring(0, -1);
  String lol = Serial.readString();
  wsUart.textAll(lol.substring(0, lol.length() - 2));
  Serial.print(lol.substring(0, lol.length() - 2));

  // Serial.print("Get data: ");
  // const size_t SZ = sizeof(SensorData);
  // uint8_t *buf = reinterpret_cast<uint8_t *>(&myData);
  // int r = Serial.readBytes(buf, SZ);
  // Serial.print(r);
  // Serial.print(" ");
  // Serial.print(SZ);
  // Serial.print(" ");
  // Serial.print(" -- ");
  // Serial.print(Serial.read());
  // Serial.print(Serial.readString());
  // Serial.print(" -- ");

  // // Serial1.readBytes(buf, SZ);
  // Serial.print(myData.time);

  // if (r == (int)SZ)
  // {
  //   String out = String(myData.time);
  //   out += ";";
  //   out += String(myData.count);
  //   out += ";";
  //   out += String(myData.gps);
  //   out += ";";
  //   out += String(myData.sd);
  //   out += ";";
  //   out += String(myData.voltage);

  //   for (int i = 0; i < 6; ++i)
  //   {
  //     out += ";";
  //     out += String(myData.val_f[i]);
  //   }
  //   Serial.print(out);
  //   wsUart.textAll(out);
  // }
  // Serial.println("");

  // while (uart.available())
  // {

  //   char c = Serial1.read();
  //   rxBuffer += c;
  //   if (c == '\n')
  //   {
  //     rxBuffer.trim();
  //     SensorData data;
  //     if (parseSensorData(rxBuffer, data))
  //     {
  //       wsUart.textAll(rxBuffer);
  //     }
  //     else
  //     {
  //       Serial.println("Parse error!");
  //     }
  //     rxBuffer = "";
  //     return;
  //   }
  // }
}
