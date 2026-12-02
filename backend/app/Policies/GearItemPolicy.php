<?php

namespace App\Policies;

use App\Models\GearItem;
use App\Models\User;

// Solo el propietario puede editar o borrar su equipo
class GearItemPolicy
{
    public function update(User $user, GearItem $gearItem): bool
    {
        return $gearItem->owner()->is($user);
    }

    public function delete(User $user, GearItem $gearItem): bool
    {
        return $gearItem->owner()->is($user);
    }
}
