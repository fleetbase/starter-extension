<?php

namespace Fleetbase\Starter\Http\Filter;

use Fleetbase\Http\Filter\Filter;

/**
 * Query string filters for `GET starter/int/v1/items`: each public method is a query param.
 */
class ItemFilter extends Filter
{
    /**
     * Console requests list the organization's items only.
     */
    public function queryForInternal(): void
    {
        $this->builder->where('company_uuid', $this->session->get('company'));
    }

    /**
     * The table's search field.
     */
    public function query(?string $searchQuery): void
    {
        $this->builder->where(function ($query) use ($searchQuery) {
            $query->where('name', 'like', '%' . $searchQuery . '%')->orWhere('public_id', 'like', '%' . $searchQuery . '%');
        });
    }

    public function status(?string $status): void
    {
        $this->builder->where('status', $status);
    }
}
