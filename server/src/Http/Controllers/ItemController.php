<?php

namespace Fleetbase\Starter\Http\Controllers;

/**
 * `starter/int/v1/items`: list, find, create, update and delete items (FleetbaseController does the work).
 */
class ItemController extends StarterResourceController
{
    /**
     * The resource to query.
     *
     * @var string
     */
    public $resource = 'item';
}
