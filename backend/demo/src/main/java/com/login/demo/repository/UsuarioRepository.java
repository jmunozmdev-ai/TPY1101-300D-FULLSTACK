package com.login.demo.repository;

import com.login.demo.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    
    // Método clave para el Login: buscará a un usuario por su username
    Optional<Usuario> findByUsername(String username);
}