import { apiRequest } from "../mocks/APIClient";

/**
 * Workshop service / adapter layer (Milestone-2 PBI-12).
 *
 * This is the single frontend integration boundary for workshop search,
 * workshop details, and workshop registration. It talks to the shared
 * /api/workshops* contract (documentation/api-contract.md) instead of
 * importing mock data directly, so the Mock Service Worker sandbox
 * (src/mocks/handlers.js) can be swapped for Team #30's production API
 * later with no changes required in the pages that call these functions.
 *
 * NOTE (Milestone 3 / PBI-13): a prior change temporarily bypassed this
 * integration boundary by importing src/mocks/data/workshops.js directly,
 * which silently dropped the registerForWorkshop export and broke workshop
 * registration. MSW sandbox deployment (see src/index.js enableMocking())
 * was fixed separately, so this adapter has been restored to go through the
 * shared API contract again instead of reaching into mock data directly.
 */
export async function getWorkshopsByZip(zipCode, eventType) {
    const params = new URLSearchParams({ zip: zipCode });

    if (eventType) {
        params.set("eventType", eventType);
    }

    const data = await apiRequest(`/workshops?${params.toString()}`, "GET");

    return {
        zipCode,
        workshops: data.workshops,
    };
}

export async function getAllWorkshops() {
    const data = await apiRequest(`/allWorkshops`, "GET");
    return data.workshops;
}

// Replaces the entire workshop.
// Will be used on admin page by first loading the existing workshop fields,
// and then saving will overwrite any changed fields by replacing the whole workshop.
export async function updateWorkshopById(workshopId, newWorkshop) {
    const data = await apiRequest(`/workshops/${workshopId}`, "PUT", newWorkshop);
    return data.updatedWorkshop;
}

export async function getWorkshopById(workshopId) {
    const data = await apiRequest(`/workshops/${workshopId}`, "GET");

    return data.workshop;
}

/**
 * Submits the Phase 1 sandbox workshop-registration demonstration
 * (PBI-8 / PBI-12). This is NOT a production registration workflow — see
 * the response `message` field and documentation/api-contract.md.
 */
export async function registerForWorkshop(workshopId, registration) {
    return apiRequest(`/workshops/${workshopId}/registrations`, "POST", registration);
}

/**
 * Creates a workshop in the sandbox environment (PBI-15). 
 * 
 * Sends workshop information through the shared API client.
 * This operation must not modify production workshop records.
 */
export async function createWorkshop(workshopData) {
    return apiRequest("/workshops", "POST", workshopData);
}
