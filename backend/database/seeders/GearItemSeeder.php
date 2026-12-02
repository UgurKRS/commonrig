<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Seeder;

class GearItemSeeder extends Seeder
{
    public function run(): void
    {
        $marta = User::where('email', 'marta@commonrig.net')->first();
        $jordi = User::where('email', 'jordi@commonrig.net')->first();

        // Busca el id de una categoría por su nombre
        $category = fn (string $name) => Category::where('name', $name)->value('id');

        $marta->gearItems()->createMany([
            [
                'category_id' => $category('Basses'),
                'brand' => 'Fender',
                'model' => 'Player Jazz Bass',
                'condition' => 'very_good',
            ],
            [
                'category_id' => $category('Amplifiers'),
                'brand' => 'Ampeg',
                'model' => 'BA-110',
                'condition' => 'good',
            ],
            [
                'category_id' => $category('Effects pedals'),
                'brand' => 'Boss',
                'model' => 'TU-3',
                'condition' => 'good',
            ],
        ]);

        $jordi->gearItems()->createMany([
            [
                'category_id' => $category('Microphones'),
                'brand' => 'Shure',
                'model' => 'SM58',
                'condition' => 'very_good',
            ],
            [
                'category_id' => $category('Effects pedals'),
                'brand' => 'Boss',
                'model' => 'DS-1',
                'condition' => 'fair',
                'is_available' => false,
            ],
        ]);
    }
}
