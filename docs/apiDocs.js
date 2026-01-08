// File: docs/apiDocs.js

export const apiDocumentation = {
    openapi: "3.0.0",
    info: {
        title: "Dokumentasi API Wisata (Open API)",
        version: "1.0.0",
        description: "Ini adalah dokumentasi resmi untuk mengakses data persebaran objek wisata.",
        contact: {
            name: "Developer Support",
            email: "support@wisata-api.com"
        }
    },
    servers: [
        {
            url: "http://localhost:5000",
            description: "Server Lokal"
        }
    ],
    tags: [
        { name: "Wisata", description: "Endpoint data objek wisata" },
        { name: "Auth", description: "Endpoint pendaftaran developer" }
    ],
    paths: {
        "/users": {
            post: {
                tags: ["Auth"],
                summary: "Daftar jadi Developer (Dapatkan API Key)",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    name: { type: "string", example: "Budi Santoso" },
                                    email: { type: "string", example: "budi@mail.com" },
                                    password: { type: "string", example: "rahasia123" },
                                    confPassword: { type: "string", example: "rahasia123" }
                                }
                            }
                        }
                    }
                },
                responses: {
                    200: { description: "Berhasil register & dapat API Key" },
                    400: { description: "Gagal (Email kembar / Password beda)" }
                }
            }
        },
        "/spots": {
            get: {
                tags: ["Wisata"],
                summary: "Ambil Semua Data Wisata",
                responses: {
                    200: { description: "List semua data wisata berhasil diambil" }
                }
            },
            post: {
                tags: ["Wisata"],
                summary: "Tambah Data Wisata Baru (Provider)",
                requestBody: {
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    name: { type: "string", example: "Candi Borobudur" },
                                    description: { type: "string", example: "Candi Buddha terbesar di dunia." },
                                    city: { type: "string", example: "Magelang" },
                                    latitude: { type: "number", example: -7.607 },
                                    longitude: { type: "number", example: 110.203 },
                                    image_url: { type: "string", example: "https://link-gambar.com/candi.jpg" }
                                }
                            }
                        }
                    }
                },
                responses: {
                    201: { description: "Data berhasil ditambahkan" }
                }
            }
        },
        "/spots/{id}": {
            get: {
                tags: ["Wisata"],
                summary: "Ambil Detail 1 Wisata berdasarkan ID",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: { description: "Detail ditemukan" }
                }
            },
            delete: {
                tags: ["Wisata"],
                summary: "Hapus Wisata",
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "integer" }
                    }
                ],
                responses: {
                    200: { description: "Data terhapus" }
                }
            }
        }
    }
};