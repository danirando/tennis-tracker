<?php

namespace App\Http\Controllers\Api;

use App\Models\Court;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class CourtController extends Controller
{
    public function index()
    {
        return Court::all();
    }

    public function store(Request $request)
    {
        $validated = $request->validate(['name' => 'required|string|max:255']);
        return Court::create($validated);
    }

    public function update(Request $request, string $id)
    {
        $court = Court::findOrFail($id);
        $validated = $request->validate(['name' => 'required|string|max:255']);
        $court->update($validated);
        return $court;
    }

    public function destroy(string $id)
    {
        $court = Court::findOrFail($id);
        $court->delete();
        return response()->json(null, 204);
    }
}
