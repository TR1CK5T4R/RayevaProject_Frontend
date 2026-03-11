import { apiClient } from './apiClient';

/**
 * generateCategory(productData)
 * POST /ai/category
 * Generates AI category metadata (primary category, SEO tags, sustainability
 * filters) for a given product.
 *
 * @param {{ productName: string, productDescription: string }} productData
 * @returns {Promise<object>} AI-generated category metadata
 * @throws {ApiError} on network / server failure
 */
export async function generateCategory(productData) {
    // Map the JS camelCase naming to the expected snake_case backend names
    const payload = {
        product_name: productData.productName,
        description: productData.productDescription
    };
    const { data } = await apiClient.post('/ai/category', payload);
    return data;
}

/**
 * generateProposal(proposalData)
 * POST /ai/proposal
 * Generates a B2B sustainable procurement proposal.
 *
 * @param {{ clientType: string, budget: number, priorityFocus: string }} proposalData
 * @returns {Promise<object>} AI-generated proposal
 * @throws {ApiError} on network / server failure
 */
export async function generateProposal(proposalData) {
    const payload = {
        client_type: proposalData.clientType,
        budget: proposalData.budget,
        priority: proposalData.priorityFocus
    };
    const { data } = await apiClient.post('/ai/proposal', payload);
    return data;
}

/**
 * saveCategoryMetadata(payload)
 * POST /ai/category/save
 * Persists AI-generated category metadata to the database.
 *
 * @throws {ApiError} on failure
 */
export async function saveCategoryMetadata(payload) {
    const backendPayload = {
        product_name: payload.productName,
        description: payload.productDescription,
        primary_category: payload.aiMetadata.primary_category,
        sub_category: payload.aiMetadata.sub_category,
        seo_tags: payload.aiMetadata.seo_tags,
        sustainability_filters: payload.aiMetadata.sustainability_filters,
    };
    const { data } = await apiClient.post('/ai/category/save', backendPayload);
    return data;
}
