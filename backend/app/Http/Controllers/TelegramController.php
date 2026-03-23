<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class TelegramController extends Controller
{
    private $botToken = 'YOUR_TELEGRAM_BOT_TOKEN'; // Replace with actual token

    public function webhook(Request $request)
    {
        $update = $request->all();

        if (isset($update['message'])) {
            $chatId = $update['message']['chat']['id'];
            $text = $update['message']['text'];

            $response = $this->handleMessage($text);

            $this->sendMessage($chatId, $response);
        }

        return response()->json(['status' => 'ok']);
    }

    private function handleMessage($text)
    {
        $text = strtolower($text);

        if (str_contains($text, 'hello') || str_contains($text, 'hi')) {
            return 'Hello! Welcome to Pawesome Retreat. How can I help you today?';
        } elseif (str_contains($text, 'appointment')) {
            return 'To book a veterinary appointment, please visit our website or contact reception.';
        } elseif (str_contains($text, 'reservation')) {
            return 'For pet hotel reservations, check availability on our site.';
        } else {
            return 'I\'m here to help with inquiries about veterinary services, hotel reservations, and more. What can I assist you with?';
        }
    }

    private function sendMessage($chatId, $text)
    {
        $url = "https://api.telegram.org/bot{$this->botToken}/sendMessage";

        Http::post($url, [
            'chat_id' => $chatId,
            'text' => $text,
        ]);
    }
}
