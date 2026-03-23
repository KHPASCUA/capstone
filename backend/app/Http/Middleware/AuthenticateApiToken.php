<?php

namespace App\Http\Middleware;

use App\Models\ApiAccessToken;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AuthenticateApiToken
{
    public function handle(Request $request, Closure $next): Response
    {
        $plainToken = $request->bearerToken();

        if (!$plainToken) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        $accessToken = ApiAccessToken::with('user')
            ->where('token_hash', hash('sha256', $plainToken))
            ->first();

        if (!$accessToken || !$accessToken->user) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        if ($accessToken->expires_at && $accessToken->expires_at->isPast()) {
            $accessToken->delete();
            return response()->json(['message' => 'Token expired.'], 401);
        }

        $accessToken->forceFill([
            'last_used_at' => now(),
        ])->save();

        $request->attributes->set('apiAccessToken', $accessToken);
        $request->setUserResolver(fn () => $accessToken->user);

        return $next($request);
    }
}
